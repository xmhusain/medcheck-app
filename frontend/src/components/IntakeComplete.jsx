const T = {
  en: {
    icon: "✅",
    title: "You're all set!",
    desc: "Your intake has been completed. A member of our team will call you shortly.",
    reason: "Reason for Visit",
    symptoms: "Symptoms",
    medications: "Medications",
    allergies: "Allergies",
    done: "Done",
  },
  es: {
    icon: "✅",
    title: "¡Todo listo!",
    desc: "Su evaluación ha sido completada. Un miembro de nuestro equipo le llamará en breve.",
    reason: "Motivo de la Visita",
    symptoms: "Síntomas",
    medications: "Medicamentos",
    allergies: "Alergias",
    done: "Finalizar",
  },
};

export default function IntakeComplete({ language, patient, summary, onDone }) {
  const t = T[language];
  return (
    <div className="screen">
      <div className="card complete-screen">
        <div className="complete-icon">{t.icon}</div>
        <h2>{t.title}</h2>
        <p className="description">{t.desc}</p>

        {summary && (
          <div className="summary-box">
            <div className="summary-row">
              <span className="summary-label">{t.reason}:</span>
              <span className="summary-value">{summary.reason_for_visit}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">{t.symptoms}:</span>
              <span className="summary-value">{summary.symptoms}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">{t.medications}:</span>
              <span className="summary-value">{summary.medications}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">{t.allergies}:</span>
              <span className="summary-value">{summary.allergies}</span>
            </div>
          </div>
        )}

        <button className="btn btn-primary" onClick={onDone}>
          {t.done}
        </button>
      </div>
    </div>
  );
}
