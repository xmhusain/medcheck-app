const T = {
  en: {
    title: "Who are you?",
    desc: "Select your role to continue.",
    patient: "Patient",
    patientDesc: "I am here for a visit",
    staff: "Staff",
    staffDesc: "Doctor, nurse, or PA",
  },
  es: {
    title: "¿Quién es usted?",
    desc: "Seleccione su rol para continuar.",
    patient: "Paciente",
    patientDesc: "Estoy aquí para una consulta",
    staff: "Personal",
    staffDesc: "Médico, enfermero/a, o PA",
  },
};

export default function RoleSelector({ language, onPatient, onStaff, onBack }) {
  const t = T[language];
  return (
    <div className="screen">
      <div className="card">
        <button className="back-btn" onClick={onBack}>← Change language / Cambiar idioma</button>
        <h2>{t.title}</h2>
        <p className="description">{t.desc}</p>
        <div className="role-grid">
          <div className="role-card" onClick={onPatient}>
            <div className="role-icon">🧑‍⚕️</div>
            <div className="role-label">{t.patient}</div>
            <div className="role-desc">{t.patientDesc}</div>
          </div>
          <div className="role-card" onClick={onStaff}>
            <div className="role-icon">👩‍⚕️</div>
            <div className="role-label">{t.staff}</div>
            <div className="role-desc">{t.staffDesc}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
