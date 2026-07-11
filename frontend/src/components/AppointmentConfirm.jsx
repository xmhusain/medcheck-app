import { useState, useEffect } from "react";

const T = {
  en: {
    title: "Your Appointment",
    desc: "We found the following appointment for you today.",
    with: "With",
    type: "Type",
    time: "Time",
    status: "Status",
    confirm: "Confirm Check-In",
    skip: "No appointment — continue to intake",
    none: "No appointments found for today.",
    noneSkip: "Continue to intake anyway",
    loading: "Loading...",
    confirmed: "Checked in!",
    error: "Could not load appointments.",
    pending: "Pending",
    checkedIn: "Checked In",
  },
  es: {
    title: "Su Cita",
    desc: "Encontramos la siguiente cita para usted hoy.",
    with: "Con",
    type: "Tipo",
    time: "Hora",
    status: "Estado",
    confirm: "Confirmar Llegada",
    skip: "Sin cita — continuar al cuestionario",
    none: "No se encontraron citas para hoy.",
    noneSkip: "Continuar al cuestionario",
    loading: "Cargando...",
    confirmed: "¡Registrado!",
    error: "No se pudieron cargar las citas.",
    pending: "Pendiente",
    checkedIn: "Registrado",
  },
};

export default function AppointmentConfirm({ language, patient, onConfirmed, onSkip }) {
  const t = T[language];
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/appointments/${patient.id}`)
      .then((r) => r.json())
      .then((d) => setAppointments(d.appointments || []))
      .catch(() => setError(t.error))
      .finally(() => setLoading(false));
  }, [patient.id]);

  async function handleConfirm(appt) {
    setConfirming(true);
    try {
      const res = await fetch("/api/appointments/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ appointment_id: appt.id, patient_id: patient.id }),
      });
      const data = await res.json();
      onConfirmed(data.appointment);
    } catch {
      onConfirmed(appt);
    }
  }

  if (loading) {
    return (
      <div className="screen">
        <div className="card" style={{ textAlign: "center" }}>
          <p style={{ color: "#64748B" }}>{t.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="card">
        <h2>{t.title}</h2>
        <p className="description">{t.desc}</p>

        {error && <p className="error-msg">{error}</p>}

        {appointments.length === 0 ? (
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <div style={{ fontSize: "36px", marginBottom: "10px" }}>📅</div>
            <p style={{ color: "#64748B", marginBottom: "20px" }}>{t.none}</p>
            <button className="btn btn-outline" onClick={onSkip}>
              {t.noneSkip}
            </button>
          </div>
        ) : (
          appointments.map((appt) => (
            <div key={appt.id}>
              <div className="appt-card">
                <div className="appt-type">{appt.type}</div>
                <div className="appt-detail">
                  {t.with}: {appt.provider}
                </div>
                <div className="appt-detail">
                  {t.time}: {appt.time}
                </div>
                <div style={{ marginTop: "10px" }}>
                  <span className={`badge ${appt.status === "checked_in" ? "badge-checked" : "badge-pending"}`}>
                    {appt.status === "checked_in" ? t.checkedIn : t.pending}
                  </span>
                </div>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => handleConfirm(appt)}
                disabled={confirming}
                style={{ marginBottom: "12px" }}
              >
                {confirming ? t.confirmed : t.confirm}
              </button>
              <button className="btn btn-secondary" onClick={onSkip}>
                {t.skip}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
