import { useState } from "react";

const T = {
  en: {
    title: "Check In",
    desc: "Enter your name and date of birth to get started.",
    name: "Full Name",
    namePlaceholder: "e.g. Maria Garcia",
    dob: "Date of Birth",
    btn: "Continue",
    loading: "Looking you up...",
    error: "Something went wrong. Please try again.",
  },
  es: {
    title: "Registrarse",
    desc: "Ingrese su nombre y fecha de nacimiento para comenzar.",
    name: "Nombre Completo",
    namePlaceholder: "ej. Maria Garcia",
    dob: "Fecha de Nacimiento",
    btn: "Continuar",
    loading: "Buscando su información...",
    error: "Algo salió mal. Por favor intente de nuevo.",
  },
};

export default function PatientIdentify({ language, onIdentified, onBack }) {
  const t = T[language];
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !dob) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/patient/identify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), dob }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      onIdentified(data.patient);
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="screen">
      <div className="card">
        <button className="back-btn" onClick={onBack}>← {language === "es" ? "Volver" : "Back"}</button>
        <h2>{t.title}</h2>
        <p className="description">{t.desc}</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.name}</label>
            <input
              type="text"
              placeholder={t.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>{t.dob}</label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !name.trim() || !dob}
          >
            {loading ? t.loading : t.btn}
          </button>
        </form>
      </div>
    </div>
  );
}
