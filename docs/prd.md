# PRD: Medical Patient Check-In Chatbot

---

### 1. Project Summary

The Medical Patient Check-In Chatbot is a conversational AI application that replaces the manual front-desk intake process at primary care and urgent care clinics. Patients identify themselves, confirm their appointment, and answer intake questions through a chat interface — in English or Spanish — on any device. When the chat is complete, clinical staff see a structured, AI-generated summary of the patient's reason for visit, symptoms, medications, allergies, and full visit history before they enter the exam room. The result is lower operating costs for the clinic, shorter patient wait times, and better-prepared providers.

- **Type**: AI-powered web application (React frontend, Python backend, Claude API)
- **Target setting**: Primary care and urgent care clinics (highest volume, largest addressable market)
- **Version**: 1.0 (demonstration and testing build — not yet cleared for live clinical use)

---

### 2. Problem Statement

Medical front desks are a bottleneck. Staff manually collect patient information at check-in, which is slow, inconsistent, and expensive. Patients wait longer than necessary, intake data is often incomplete, and clinical staff walk into exam rooms without enough context to be effective from the first minute. This problem is felt most acutely in primary care and urgent care settings, where patient volume is high and margins are thin. Automating the check-in and intake process reduces operating costs, shortens wait times, and gives doctors, nurses, and physician assistants better information before they ever enter the room.

---

### 3. Target Users

There are two distinct user types for this application.

**Primary user — Patients**
New and returning patients at a primary care or urgent care clinic. They interact with the chatbot to complete intake before their visit. They may be on a clinic-owned tablet in the waiting room or on their own phone before arriving. They range in age and technical comfort. The app must be simple enough for a first-time user with no instructions.

**Secondary user — Clinical staff**
Doctors, nurses, and physician assistants who read the AI-generated intake summary before entering the exam room. They access a protected staff view within the same application. Their goal is to arrive at the exam room prepared, without having to ask the patient to repeat information they already provided.

---

### 4. User Personas

**Persona 1 — Maria, 52, New Patient**
Maria is visiting an urgent care clinic for the first time with a persistent cough. She is moderately comfortable with smartphones but has never used a medical app. She is in a hurry and frustrated by paperwork. She needs the check-in to be fast, clear, and reassuring. She speaks both English and Spanish and prefers Spanish when given the option. Her biggest fear is being asked the same questions twice — once by the app and again by the nurse.

**Persona 2 — James, 34, Returning Patient**
James is a busy professional with a scheduled appointment at his primary care doctor. He wants to complete check-in before he arrives so he does not have to wait. He is tech-savvy and expects the app to remember him and pre-fill anything it already knows. He recently started a new medication and wants to make sure his doctor sees that before they meet.

**Persona 3 — Dr. Patel, 41, Physician**
Dr. Patel sees 20 to 25 patients per day. She has no time to read long notes between appointments. She needs a fast, scannable summary that surfaces the most important information — especially changes since the last visit. She logs in with a username and password and wants the interface to be clean and clinical, not consumer-facing. Her biggest frustration is walking into a room underprepared because intake was incomplete.

---

### 5. Core Features

The following five features make up the full scope of version one.

| Feature | Description | Priority |
|---|---|---|
| Intake chat | Conversational AI guides patients through reason for visit, symptoms, medications, and allergies | Must-have |
| Patient identification | Patient identifies by name and date of birth; new profiles are created automatically | Must-have |
| Appointment check-in | Patient confirms their scheduled appointment as part of the intake flow | Must-have |
| Staff summary view | Protected screen showing AI-generated clinical summary and full visit history per patient | Must-have |
| Visit history | All prior intake records for returning patients are surfaced in the staff view | Should-have |
| Bilingual support | Full English and Spanish support throughout the patient-facing chat | Should-have |
| Remote check-in | Patients can complete intake from their own device before arriving at the clinic | Nice-to-have |
| Daily patient list | Staff see all patients scheduled for the day in a single scrollable list | Nice-to-have |

---

### 6. Goals

1. Reduce front-desk staff time spent on patient intake by 60% within 6 months of launch [ASSUMPTION: baseline currently measured or estimable]
2. Decrease average patient check-in time from arrival to ready-for-provider to under 5 minutes [ASSUMPTION: current average is 10 to 15 minutes]
3. Increase intake data completeness (reason for visit, symptoms, medications, allergies captured) to 90% or more per visit
4. Surface AI-generated visit context to clinical staff for 100% of completed check-ins
5. Achieve a patient satisfaction score of 4 out of 5 or higher for the check-in experience within 3 months of launch [ASSUMPTION: clinic has a mechanism to collect this]

---

### 7. Requirements

#### Functional Requirements

**Patient flow**
- The app must allow a patient to select their preferred language (English or Spanish) at the start of every session
- The app must identify a patient by name and date of birth, matching them to an existing profile or creating a new one
- The app must guide the patient through at minimum four intake fields: reason for visit, primary symptom, current medications, and known allergies
- The app must allow a patient to confirm a scheduled appointment as part of the intake flow
- The app must reset the session automatically after 2 minutes of patient inactivity
- The app must resume a session in progress if the patient re-identifies before the timeout

**Staff flow**
- The app must present a role selection screen at launch (patient or staff)
- Staff must authenticate with a username and password before accessing the summary view
- The staff summary view must display for each completed intake: patient name, reason for visit, symptoms, medications, allergies, and an AI-generated clinical paragraph
- The staff view must display the full visit history for returning patients, sorted with the most recent visit at the top
- Staff must check the summary view manually — there are no push alerts or sounds in version one

**AI behavior**
- The AI must generate summaries in clinical language, not the patient's verbatim words
- The AI must not provide diagnoses, prescriptions, or medical advice of any kind

#### Non-Functional Requirements

- The app must run in a modern web browser on both desktop and mobile devices
- The app must support both in-clinic (shared tablet) and remote (patient's own phone) usage
- All intake and summary data must be stored using mock data in version one — no real patient records
- The app must load the intake chat interface in under 3 seconds on a standard clinic Wi-Fi connection [ASSUMPTION: clinic has standard broadband]
- The app must be built with a React frontend and Python backend

---

### 8. User Stories

#### Must-have

- As a patient, I want to identify myself by name and date of birth so that the app knows who I am before I start the intake.
- As a patient, I want to answer intake questions through a chat interface so that I can describe my reason for visit, symptoms, medications, and allergies in a natural way.
- As a patient, I want to confirm my scheduled appointment as part of check-in so that the clinic knows I have arrived.
- As a doctor, nurse, or physician assistant, I want to view a plain-language summary of a patient's intake so that I am prepared before entering the exam room.

#### Should-have

- As a returning patient, I want the app to remember my previous visits so that I do not have to re-enter information I have already provided.
- As a patient, I want to use the app in Spanish so that I can complete check-in in my preferred language.
- As a clinical staff member, I want to see flags or highlights from a patient's history alongside their current intake so that I can spot changes or patterns quickly.

#### Nice-to-have

- As a patient, I want to complete check-in from my phone before I arrive at the clinic so that I can skip the waiting room intake process.
- As a clinical staff member, I want to see all patients for the day in a single list view so that I can quickly move between summaries.

---

### 9. Acceptance Criteria

**Patient identification**
- Given a patient opens the app, when they enter their name and date of birth, then the system either matches them to an existing profile or creates a new one and starts the intake flow.

**Intake chat completion**
- Given a patient has identified themselves, when they complete the chat, then the system has captured at minimum: reason for visit, primary symptom, current medications (or confirmation of none), and known allergies (or confirmation of none).
- Given a patient is inactive for 2 minutes, when the timeout triggers, then the session resets and the patient must re-identify to start again.
- Given a patient abandons the chat midway and returns before the timeout, when they re-identify, then the system resumes from where they left off.

**Appointment check-in**
- Given a patient has a scheduled appointment, when they confirm it during check-in, then the appointment status is updated to "checked in" and visible in the staff view.

**Staff summary view**
- Given a patient has completed intake, when a staff member opens the summary view, then they see: patient name, reason for visit, symptoms, medications, allergies, and an AI-generated one-paragraph overview.
- Given a returning patient, when the staff member views the summary, then the full visit history is shown alongside the current intake, with the most recent visit at the top.

**Language support**
- Given a patient selects Spanish at the start of the session, when they proceed through the entire intake flow, then all chat messages, prompts, and responses are displayed in Spanish.

---

### 10. Risks and Assumptions

| Risks | Assumptions |
|---|---|
| Patients with low digital literacy may abandon the chat before completing intake | Patients are comfortable enough with a smartphone or tablet to complete a text-based chat |
| AI-generated summaries may miss clinically important details the patient mentioned | The Claude API can reliably extract and summarize structured medical intake data from conversational input |
| Spanish translation quality may be inconsistent for medical terminology | English and Spanish are sufficient for the MVP clinic's patient population |
| Returning patient visit history requires persistent storage — this adds complexity early | A simple file-based or in-memory mock store is sufficient for version one testing |
| Staff may not adopt the summary view if the login adds friction | Clinical staff will accept a one-time username and password login to access the summary view |
| Without HIPAA compliance, the app cannot be used with real patient data in a production clinic | The version one build is for demonstration, testing, and course use only — not for live clinical deployment |

---

### 11. Out-of-Scope Items

- No real EHR or medical records integration in version one — the app does not read from or write to any existing clinical system
- No HIPAA compliance or legal certification in version one — the app uses mock data only and is not cleared for use with real patient health information
- No multi-tenant support in version one — the app is built for a single clinic or practice
- No administrative dashboard for clinic managers to configure or manage the system
- No billing, insurance verification, or payment collection
- No prescription or diagnosis output — the AI collects and summarizes, it does not give medical advice
- No native mobile app — the app runs in a browser only
- No push notifications or real-time alerts for staff in version one

---

### 12. Success Metrics

**Leading indicators (early signals within the first 4 weeks)**
- Percentage of intake sessions completed without abandonment — target 80% or higher
- Average time to complete a full intake session — target under 5 minutes
- Percentage of staff summary views opened before a visit — target 70% or higher

**Lagging indicators (outcomes measured at 3 to 6 months)**
- Reduction in front-desk staff time spent on check-in — target 60% reduction
- Improvement in intake data completeness per visit — target 90% of required fields captured
- Patient satisfaction score for the check-in experience — target 4 out of 5 or higher
- Clinical staff self-reported preparedness before visits — target measurable improvement over baseline [ASSUMPTION: a baseline survey is conducted before launch]

---

### 13. Implementation Plan

The build is organized into three phases. Each phase produces a working, testable increment.

**Phase 1 — Patient intake (core)**
Build the patient-facing chat flow end to end. This includes language selection, patient identification, the intake chat, appointment confirmation, and session timeout. All data uses mock JSON files.

Deliverables:
- React frontend with chat UI
- Python backend with Claude API integration
- Mock patient profiles and intake scenarios
- Session management and 2-minute timeout

**Phase 2 — Staff summary view**
Build the staff-facing side of the application. This includes role selection at launch, staff login with username and password, the summary view per patient, and visit history display.

Deliverables:
- Role selection screen
- Staff authentication (username and password)
- Patient intake summary screen with AI-generated clinical paragraph
- Visit history panel for returning patients

**Phase 3 — Bilingual support and remote check-in**
Add Spanish language support throughout the patient flow. Add the ability for patients to complete intake remotely from their own device before arriving.

Deliverables:
- Full English and Spanish toggle in the patient chat
- Remote-accessible check-in link or URL
- End-to-end testing of both language flows

---

### 14. Milestones

| Milestone | Description | Target |
|---|---|---|
| M1 — Intake chat working | Patient can complete full intake in English with mock data | End of Phase 1 |
| M2 — Staff view working | Staff can log in and read a completed intake summary | End of Phase 2 |
| M3 — Spanish support live | Patient can complete full intake in Spanish | End of Phase 3 |
| M4 — Remote check-in working | Patient can complete intake from their own device | End of Phase 3 |
| M5 — Demo-ready build | All must-have features working, all mock data in place, app runs without errors | Before engineering handoff |

---

### 15. Next Steps

1. **Resolve remaining [ASSUMPTION] items** in Sections 6 and 12 — confirm baseline metrics with the clinic before setting final targets
2. **Set up the project repository** — create the frontend, backend, and mock data folder structure as defined in CLAUDE.md
3. **Build Phase 1** — start with the patient intake chat as the core feature
4. **Test with mock personas** — use the three personas (Maria, James, Dr. Patel) to walk through each flow before moving to Phase 2
5. **Schedule a Phase 1 review** — demo the working intake chat before starting the staff summary view

---

All **[NEEDS INPUT]** items have been resolved. Review the remaining **[ASSUMPTION]** items in Sections 6 and 12 before sharing with engineering — these relate to baseline metrics that should be confirmed with the clinic before launch.
