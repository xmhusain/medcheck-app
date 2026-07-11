# Medical Patient Check-In Chatbot

## What this project is

A chatbot-based agentic web application that replaces the front-desk medical office staff workflow. New and existing patients interact with a conversational AI to provide their reason for visit, complete intake questions, and get ready before seeing a doctor, nurse, or physician assistant.

- Audience: Consumer patients (B2C) walking into a medical office
- End users of the AI output: Doctors, nurses, and physician assistants
- Stack: React frontend, Python backend
- Status: In development

## Business goal

This app exists to:
- Reduce front-desk staff workload and clinic operating expenses, improving margins for the practice
- Reduce patient wait times and increase patient throughput per hour
- Improve intake accuracy by capturing structured, consistent data before every visit
- Combine current intake data with historical patient data to surface upfront insights and context for doctors, nurses, and physician assistants before they enter the room

## Target clinic type (MVP)

Primary care and urgent care clinics — the largest volume of outpatient visits in the US and the highest-value starting point for this product.

## Core feature (what done looks like)

A patient can open the app, start a chat session, answer intake questions (reason for visit, symptoms, medications, allergies), and have that information summarized and ready for the clinical staff before the visit begins.

## Features (all versions)

1. **Intake chat** (core): Patient answers reason for visit, symptoms, medications, and allergies through a conversational AI
2. **Patient login and ID lookup**: Patient identifies themselves (name, date of birth, or ID) before starting the chat
3. **Appointment check-in**: Patient confirms their scheduled appointment as part of the check-in flow
4. **Staff summary view**: A read-only screen where doctors, nurses, and physician assistants see the completed intake summary before the visit
5. **Visit history**: Returning patients have prior visit data surfaced and combined with current intake to give clinical staff richer context and insights

## Project structure (to be built)

```
/
├── CLAUDE.md               <- this file
├── frontend/               <- React app (patient-facing chat UI)
├── backend/                <- Python app (AI agent, logic, API)
└── mock_data/              <- Sample patient records and intake scenarios for testing
```

## Tech stack

- Frontend: React (JavaScript)
- Backend: Python (FastAPI or Flask)
- AI: Claude API via the Anthropic SDK
- Mock data: JSON files simulating patient records, visit reasons, and intake responses

## How Claude should work in this project

- Write all code without comments
- Never add code comments of any kind
- Explain decisions in plain English in chat, not inside the code
- Always create mock data for any feature that needs real data to test
- Prefer simple, working solutions over elegant abstractions
- This is a zero-to-one build by someone with no prior coding experience, so keep things as simple and direct as possible
- If something can be done in fewer files or fewer steps, do it that way
- Flag anything that a non-technical person would need to understand before proceeding
- Never assume coding knowledge; explain what to run and how to run it

## Mock data

All features must be testable without a real database or real patient records. Create mock JSON files in `mock_data/` for:

- Patient profiles (name, date of birth, insurance, existing conditions)
- Visit reasons and symptom descriptions
- Medication and allergy lists
- Sample intake conversation transcripts

## Assumptions

- App runs in a browser on any device (clinic tablet, kiosk, or patient's personal phone)
- Patients can use the app both on-site in the clinic and remotely before arriving
- Supported languages: English and Spanish
- Single clinic or practice for the MVP (not a multi-tenant SaaS in version one)
- No real patient database in version one; all testing uses mock data
- Clinical staff view is read-only; no editing or note-taking by staff in version one

## What this app does NOT do

- No real EHR or medical records integration (out of scope)
- No real authentication system in the first version
- No HIPAA compliance work in the first version (mock data only)
