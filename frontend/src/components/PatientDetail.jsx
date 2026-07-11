import { useState, useEffect } from "react";

export default function PatientDetail({ patientId, onBack }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/staff/patient/${patientId}/intake`)
      .then((r) => r.json())
      .then(setData)
      .catch(() => setError("Could not load patient data."))
      .finally(() => setLoading(false));
  }, [patientId]);

  function formatDate(dateStr) {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    return `${m}/${d}/${y}`;
  }

  function formatApptTime(time) {
    if (!time) return "";
    const [h, m] = time.split(":");
    const hour = parseInt(h);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
  }

  function formatCheckinTime(isoString) {
    if (!isoString) return null;
    return new Date(isoString).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  if (loading) {
    return (
      <div style={{ flex: 1 }}>
        <div className="staff-container">
          <p style={{ color: "#64748B", textAlign: "center", padding: "40px" }}>Loading patient data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ flex: 1 }}>
        <div className="staff-container">
          <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>
          <p className="error-msg">{error}</p>
        </div>
      </div>
    );
  }

  const { patient, appointment, today_intake, visit_history } = data;

  return (
    <div style={{ flex: 1 }}>
      <div className="staff-container">
        <button className="back-btn" onClick={onBack}>← Back to Dashboard</button>

        <div className="detail-card" style={{ marginBottom: "20px" }}>
          <div className="detail-card-header">
            <h3>{patient.name}</h3>
            <div className="meta">
              DOB: {formatDate(patient.dob)}
              {appointment && ` · ${appointment.type}`}
              {appointment && ` · Appt: ${formatApptTime(appointment.time)}`}
              {appointment?.checked_in_at && ` · Checked in: ${formatCheckinTime(appointment.checked_in_at)}`}
              {appointment && ` · PCP: ${appointment.provider}`}
            </div>
          </div>
          <div className="detail-card-body">
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "13px", color: "#64748B" }}>Insurance: {patient.insurance}</span>
              <span style={{ color: "#E2E8F0" }}>·</span>
              <span style={{ fontSize: "13px", color: "#64748B" }}>Phone: {patient.phone}</span>
            </div>
          </div>
        </div>

        <div className="detail-card" style={{ marginBottom: "20px" }}>
          <div className="detail-card-header" style={{ background: today_intake ? "#1E40AF" : "#64748B" }}>
            <h3>Today's Intake</h3>
            <div className="meta">
              {today_intake ? "Completed" : "Not yet completed"}
            </div>
          </div>
          <div className="detail-card-body">
            {today_intake ? (
              <>
                {today_intake.triage_level && (
                  <div style={{ marginBottom: "16px", display: "flex", alignItems: "flex-start", gap: "12px", background: today_intake.triage_level === "immediate" ? "#FEF2F2" : today_intake.triage_level === "urgent" ? "#FFFBEB" : "#F0FDF4", border: `1.5px solid ${today_intake.triage_level === "immediate" ? "#FECACA" : today_intake.triage_level === "urgent" ? "#FDE68A" : "#BBF7D0"}`, borderRadius: "10px", padding: "14px 16px" }}>
                    <span className={`badge badge-triage-${today_intake.triage_level}`} style={{ whiteSpace: "nowrap", flexShrink: 0 }}>
                      {today_intake.triage_level === "immediate" ? "Immediate" : today_intake.triage_level === "urgent" ? "Urgent" : "Routine"}
                    </span>
                    <span style={{ fontSize: "13px", color: "#374151", lineHeight: 1.5 }}>{today_intake.triage_reason}</span>
                  </div>
                )}

                {today_intake.red_flags && today_intake.red_flags.length > 0 && (
                  <div style={{ marginBottom: "16px", background: "#FEF2F2", border: "1.5px solid #FECACA", borderRadius: "10px", padding: "14px 16px" }}>
                    <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: "#DC2626", marginBottom: "10px" }}>
                      AI Red Flag Alerts
                    </div>
                    {today_intake.red_flags.map((flag, i) => (
                      <div key={i} style={{ display: "flex", gap: "8px", marginBottom: i < today_intake.red_flags.length - 1 ? "8px" : 0 }}>
                        <span style={{ color: "#DC2626", fontWeight: 700, flexShrink: 0 }}>⚠</span>
                        <span style={{ fontSize: "13px", color: "#7F1D1D", lineHeight: 1.5 }}>{flag}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="intake-grid">
                  <div className="intake-field">
                    <div className="field-label">Reason for Visit</div>
                    <div className="field-value">{today_intake.reason_for_visit}</div>
                  </div>
                  <div className="intake-field">
                    <div className="field-label">Symptoms</div>
                    <div className="field-value">{today_intake.symptoms}</div>
                  </div>
                  <div className="intake-field">
                    <div className="field-label">Medications</div>
                    <div className="field-value">{today_intake.medications}</div>
                  </div>
                  <div className="intake-field">
                    <div className="field-label">Allergies</div>
                    <div className="field-value">{today_intake.allergies}</div>
                  </div>
                </div>
                {today_intake.summary && (
                  <div className="clinical-summary">
                    <div className="summary-label">AI Clinical Summary</div>
                    <div className="summary-text">{today_intake.summary}</div>
                  </div>
                )}
              </>
            ) : (
              <div className="no-intake-notice">
                <div className="icon">⏳</div>
                <p>Patient has not completed intake yet.</p>
              </div>
            )}
          </div>
        </div>

        {visit_history && visit_history.length > 0 && (
          <div className="detail-card">
            <div className="detail-card-header" style={{ background: "#374151" }}>
              <h3>Visit History</h3>
              <div className="meta">{visit_history.length} visit(s) on record</div>
            </div>
            <div className="detail-card-body">
              {visit_history.map((v) => (
                <div key={v.id} className="visit-history-item">
                  <div className="visit-date">{formatDate(v.date)}</div>
                  <div className="visit-summary">{v.summary}</div>
                  <div style={{ marginTop: "8px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                    {v.medications && (
                      <span style={{ fontSize: "12px", color: "#64748B" }}>
                        <strong>Meds:</strong> {v.medications}
                      </span>
                    )}
                    {v.allergies && (
                      <span style={{ fontSize: "12px", color: "#DC2626" }}>
                        <strong>Allergies:</strong> {v.allergies}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
