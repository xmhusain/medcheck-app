import os
import json
import re
from datetime import datetime
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from anthropic import Anthropic

load_dotenv()

app = FastAPI(title="MedCheck API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Anthropic()

MOCK_DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "mock_data")


def load_json(filename):
    with open(os.path.join(MOCK_DATA_DIR, filename)) as f:
        return json.load(f)


def save_json(filename, data):
    with open(os.path.join(MOCK_DATA_DIR, filename), "w") as f:
        json.dump(data, f, indent=2)


class IdentifyRequest(BaseModel):
    name: str
    dob: str


class CheckinRequest(BaseModel):
    appointment_id: str
    patient_id: str


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    patient_id: str
    messages: List[ChatMessage]
    language: str = "en"


class LoginRequest(BaseModel):
    username: str
    password: str


@app.post("/api/patient/identify")
def identify_patient(req: IdentifyRequest):
    patients = load_json("patients.json")
    for p in patients:
        if p["name"].lower() == req.name.strip().lower() and p["dob"] == req.dob:
            return {"patient_id": p["id"], "patient": p, "is_new": False}
    new_id = f"p{len(patients) + 1:03d}"
    new_patient = {
        "id": new_id,
        "name": req.name.strip(),
        "dob": req.dob,
        "insurance": "Not provided",
        "phone": "Not provided",
        "created_at": datetime.now().isoformat(),
    }
    patients.append(new_patient)
    save_json("patients.json", patients)
    return {"patient_id": new_id, "patient": new_patient, "is_new": True}


@app.get("/api/appointments/{patient_id}")
def get_appointments(patient_id: str):
    appointments = load_json("appointments.json")
    patient_appts = [a for a in appointments if a["patient_id"] == patient_id]
    return {"appointments": patient_appts}


@app.post("/api/appointments/checkin")
def checkin_appointment(req: CheckinRequest):
    appointments = load_json("appointments.json")
    for a in appointments:
        if a["id"] == req.appointment_id and a["patient_id"] == req.patient_id:
            a["status"] = "checked_in"
            a["checked_in_at"] = datetime.now().isoformat()
            save_json("appointments.json", appointments)
            return {"success": True, "appointment": a}
    raise HTTPException(status_code=404, detail="Appointment not found")


@app.post("/api/chat/message")
def chat_message(req: ChatRequest):
    visits = load_json("visits.json")
    patient_visits = [v for v in visits if v["patient_id"] == req.patient_id]

    history_context = ""
    if patient_visits:
        history_context = f"\n\nThis patient has {len(patient_visits)} prior visit(s) on record:\n"
        for v in sorted(patient_visits, key=lambda x: x["date"], reverse=True)[:3]:
            history_context += f"- {v['date']}: {v['summary']}\n"

    lang_instruction = "You must respond entirely in Spanish." if req.language == "es" else "Respond in English."

    system_prompt = f"""You are a warm and professional medical intake assistant at a primary care and urgent care clinic.

Your job is to collect the following four pieces of information through natural conversation:
1. Reason for visit / chief complaint
2. Duration and description of symptoms
3. Current medications (ask the patient to confirm if they take none)
4. Known allergies (ask the patient to confirm if they have none)

Rules:
- Ask one question at a time. Do not ask multiple questions in one message.
- Be concise, warm, and reassuring.
- Do not provide any medical advice, diagnoses, or treatment recommendations.
- Do not mention that you are an AI or a chatbot.
- {lang_instruction}
{history_context}

When you have collected all four pieces of information, end your final message with exactly the token [INTAKE_COMPLETE] followed by a JSON block in this format:
{{"reason_for_visit": "...", "symptoms": "...", "medications": "...", "allergies": "...", "clinical_summary": "Patient presents with...", "triage_level": "routine|urgent|immediate", "triage_reason": "One sentence explaining the triage level.", "red_flags": ["Flag 1", "Flag 2"]}}

Rules for the AI fields:
- triage_level must be exactly one of: "routine", "urgent", or "immediate"
  - "routine": standard visit, no concerning indicators
  - "urgent": symptoms warrant prompt attention within the hour (e.g. severe pain, high fever, worsening chronic condition)
  - "immediate": symptoms suggest a potential emergency (e.g. chest pain, difficulty breathing, stroke symptoms, severe allergic reaction)
- triage_reason: one concise sentence explaining why this triage level was assigned
- red_flags: a list of specific clinical concerns the provider should know before entering (critical allergies, drug interactions, symptom severity, history patterns). Leave as an empty list [] if there are none.
- clinical_summary should be written in professional clinical language suitable for a physician to read before entering the exam room.
- Do not include [INTAKE_COMPLETE] until all four fields are collected and confirmed."""

    messages = [{"role": m.role, "content": m.content} for m in req.messages]

    if not messages:
        messages = [{"role": "user", "content": "Hello, I am ready to begin my check-in."}]

    response = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=1024,
        system=system_prompt,
        messages=messages,
    )

    content = response.content[0].text
    is_complete = "[INTAKE_COMPLETE]" in content

    summary_data = None
    display_content = content

    if is_complete:
        parts = content.split("[INTAKE_COMPLETE]")
        display_content = parts[0].strip()
        try:
            json_match = re.search(r"\{.*\}", parts[1], re.DOTALL)
            if json_match:
                summary_data = json.loads(json_match.group())
                new_visit = {
                    "id": f"v{len(visits) + 1:03d}",
                    "patient_id": req.patient_id,
                    "date": datetime.now().strftime("%Y-%m-%d"),
                    "reason_for_visit": summary_data.get("reason_for_visit", ""),
                    "symptoms": summary_data.get("symptoms", ""),
                    "medications": summary_data.get("medications", ""),
                    "allergies": summary_data.get("allergies", ""),
                    "summary": summary_data.get("clinical_summary", ""),
                    "triage_level": summary_data.get("triage_level", "routine"),
                    "triage_reason": summary_data.get("triage_reason", ""),
                    "red_flags": summary_data.get("red_flags", []),
                    "created_at": datetime.now().isoformat(),
                }
                visits.append(new_visit)
                save_json("visits.json", visits)
        except Exception:
            pass

    return {
        "response": display_content,
        "is_complete": is_complete,
        "summary": summary_data,
    }


@app.post("/api/staff/login")
def staff_login(req: LoginRequest):
    staff_list = load_json("staff.json")
    for s in staff_list:
        if s["username"] == req.username and s["password"] == req.password:
            return {
                "success": True,
                "staff": {"id": s["id"], "name": s["name"], "role": s["role"]},
            }
    raise HTTPException(status_code=401, detail="Invalid username or password")


@app.get("/api/staff/patients")
def get_staff_patients():
    appointments = load_json("appointments.json")
    patients = load_json("patients.json")
    visits = load_json("visits.json")
    today = datetime.now().strftime("%Y-%m-%d")

    result = []
    for appt in appointments:
        patient = next((p for p in patients if p["id"] == appt["patient_id"]), None)
        if not patient:
            continue
        today_intake = next(
            (v for v in reversed(visits) if v["patient_id"] == patient["id"] and v["date"] == today),
            None,
        )
        result.append({
            "appointment": appt,
            "patient": patient,
            "intake_complete": today_intake is not None,
            "latest_intake": today_intake,
        })

    result.sort(key=lambda x: x["appointment"]["time"])
    return {"patients": result}


@app.get("/api/staff/patient/{patient_id}/intake")
def get_patient_intake(patient_id: str):
    patients = load_json("patients.json")
    visits = load_json("visits.json")
    appointments = load_json("appointments.json")
    today = datetime.now().strftime("%Y-%m-%d")

    patient = next((p for p in patients if p["id"] == patient_id), None)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    today_visits = [v for v in visits if v["patient_id"] == patient_id and v["date"] == today]
    all_visits = sorted(
        [v for v in visits if v["patient_id"] == patient_id],
        key=lambda x: x["date"],
        reverse=True,
    )
    patient_appts = [a for a in appointments if a["patient_id"] == patient_id]

    return {
        "patient": patient,
        "appointment": patient_appts[0] if patient_appts else None,
        "today_intake": today_visits[-1] if today_visits else None,
        "visit_history": all_visits,
    }
