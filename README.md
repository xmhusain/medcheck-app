# MedCheck — Medical Patient Check-In Chatbot

A conversational AI application that replaces the manual front-desk intake process at primary care and urgent care clinics.

---

## What it does

**Patients** identify themselves, confirm their appointment, and answer intake questions through an AI chat interface — in English or Spanish.

**Clinical staff** (doctors, nurses, PAs) log in to a protected dashboard and read a structured, AI-generated summary of each patient before the visit.

---

## Prerequisites

Before running the app, make sure you have the following installed:

- **Python 3.10 or higher** — [Download here](https://www.python.org/downloads/)
- **Node.js 18 or higher** — [Download here](https://nodejs.org/)
- **An Anthropic API key** — [Get one here](https://console.anthropic.com/)

To check if you have them installed, open your terminal and run:

```
python3 --version
node --version
```

---

## Project structure

```
module-1-project/
├── backend/          Python FastAPI server (AI, data, API)
├── frontend/         React app (patient and staff UI)
├── mock_data/        Sample patients, appointments, visits, staff
├── docs/             PRD and project documentation
└── README.md         This file
```

---

## Step 1 — Set up the backend

Open a terminal window and run these commands one at a time:

```
cd module-1-project/backend
```

Create a virtual environment (a clean Python workspace):

```
python3 -m venv venv
```

Activate it:

```
source venv/bin/activate
```

Install the required packages:

```
pip install -r requirements.txt
```

Create your environment file:

```
cp .env.example .env
```

Open the `.env` file and replace `your_api_key_here` with your actual Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
```

Start the backend server:

```
uvicorn main:app --reload
```

You should see: `Uvicorn running on http://127.0.0.1:8000`

Leave this terminal window open and running.

---

## Step 2 — Set up the frontend

Open a **second** terminal window and run:

```
cd module-1-project/frontend
```

Install the required packages:

```
npm install
```

Start the frontend:

```
npm run dev
```

You should see: `Local: http://localhost:5173`

---

## Step 3 — Open the app

Open your browser and go to: **http://localhost:5173**

---

## How to use the app

### Patient flow

1. Select your language (English or Spanish)
2. Select **Patient**
3. Enter your name and date of birth

Use one of the pre-loaded test patients:

| Name | Date of Birth |
|---|---|
| Maria Garcia | 1974-03-15 |
| James Wilson | 1992-07-22 |
| Robert Chen | 1965-11-08 |

Or type any name and date of birth to create a new patient profile.

4. Confirm or skip your appointment
5. Answer the AI intake questions (reason for visit, symptoms, medications, allergies)
6. The session auto-resets after 2 minutes of inactivity

### Staff flow

1. Select **Staff**
2. Log in with the demo credentials:
   - Username: `dr.patel` / Password: `clinic123`
   - Username: `nurse.kim` / Password: `clinic123`
3. View the patient list and intake status
4. Click any patient to see their full summary and visit history

---

## Troubleshooting

**"Cannot connect to API"**
The backend is not running. Go back to your first terminal window and make sure you ran `uvicorn main:app --reload`.

**"ANTHROPIC_API_KEY is missing"**
Open `backend/.env` and confirm your API key is set correctly. It should start with `sk-ant-`.

**The chat does not respond**
Check the backend terminal for error messages. The most common cause is a missing or invalid API key.

**No patients appear in the staff dashboard**
The staff dashboard shows patients whose appointments are on file. All three test patients are pre-loaded and will appear automatically.

---

## Mock data

All data is stored as JSON files in the `mock_data/` folder. Nothing is sent to an external database. You can edit these files directly to add or change test data.

| File | Contents |
|---|---|
| patients.json | Patient profiles |
| appointments.json | Scheduled appointments |
| visits.json | Past visit records |
| staff.json | Staff login credentials |

---

## Important notes

- This application uses mock data only and is not cleared for use with real patient health information.
- It is not HIPAA-compliant and is intended for demonstration and learning purposes only.
- Do not enter real patient data into this application.
