import { useState } from "react";
import LanguageSelector from "./components/LanguageSelector";
import RoleSelector from "./components/RoleSelector";
import PatientIdentify from "./components/PatientIdentify";
import AppointmentConfirm from "./components/AppointmentConfirm";
import IntakeChat from "./components/IntakeChat";
import IntakeComplete from "./components/IntakeComplete";
import StaffLogin from "./components/StaffLogin";
import StaffDashboard from "./components/StaffDashboard";
import PatientDetail from "./components/PatientDetail";

export default function App() {
  const [screen, setScreen] = useState("language");
  const [language, setLanguage] = useState("en");
  const [patient, setPatient] = useState(null);
  const [appointment, setAppointment] = useState(null);
  const [intakeSummary, setIntakeSummary] = useState(null);
  const [staff, setStaff] = useState(null);
  const [selectedPatientId, setSelectedPatientId] = useState(null);

  function resetToStart() {
    setScreen("language");
    setLanguage("en");
    setPatient(null);
    setAppointment(null);
    setIntakeSummary(null);
  }

  const T = {
    en: { appName: "MedCheck", tagline: "Patient Check-In" },
    es: { appName: "MedCheck", tagline: "Registro de Pacientes" },
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <header className="app-header">
        <span className="logo">{T[language].appName}</span>
        <span className="subtitle">{T[language].tagline}</span>
      </header>

      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {screen === "language" && (
          <LanguageSelector
            onSelect={(lang) => {
              setLanguage(lang);
              setScreen("role");
            }}
          />
        )}

        {screen === "role" && (
          <RoleSelector
            language={language}
            onPatient={() => setScreen("identify")}
            onStaff={() => setScreen("staff_login")}
            onBack={() => setScreen("language")}
          />
        )}

        {screen === "identify" && (
          <PatientIdentify
            language={language}
            onIdentified={(p) => {
              setPatient(p);
              setScreen("appointment");
            }}
            onBack={() => setScreen("role")}
          />
        )}

        {screen === "appointment" && (
          <AppointmentConfirm
            language={language}
            patient={patient}
            onConfirmed={(appt) => {
              setAppointment(appt);
              setScreen("chat");
            }}
            onSkip={() => setScreen("chat")}
          />
        )}

        {screen === "chat" && (
          <IntakeChat
            language={language}
            patient={patient}
            onComplete={(summary) => {
              setIntakeSummary(summary);
              setScreen("complete");
            }}
            onTimeout={resetToStart}
          />
        )}

        {screen === "complete" && (
          <IntakeComplete
            language={language}
            patient={patient}
            summary={intakeSummary}
            onDone={resetToStart}
          />
        )}

        {screen === "staff_login" && (
          <StaffLogin
            onLogin={(s) => {
              setStaff(s);
              setScreen("staff_dashboard");
            }}
            onBack={() => setScreen("role")}
          />
        )}

        {screen === "staff_dashboard" && (
          <StaffDashboard
            staff={staff}
            onSelectPatient={(id) => {
              setSelectedPatientId(id);
              setScreen("patient_detail");
            }}
            onLogout={() => {
              setStaff(null);
              setScreen("language");
            }}
          />
        )}

        {screen === "patient_detail" && (
          <PatientDetail
            patientId={selectedPatientId}
            onBack={() => setScreen("staff_dashboard")}
          />
        )}
      </main>
    </div>
  );
}
