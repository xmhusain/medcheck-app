import { useState, useEffect } from "react";

export default function StaffDashboard({ staff, onSelectPatient, onLogout }) {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/staff/patients")
      .then((r) => r.json())
      .then((d) => setPatients(d.patients || []))
      .catch(() => setError("Could not load patient list."))
      .finally(() => setLoading(false));
  }, []);

  function formatDob(dob) {
    if (!dob) return "";
    const [y, m, d] = dob.split("-");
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

  function getWaitTime(checkedInAt) {
    if (!checkedInAt) return null;
    const diffMins = Math.floor((new Date() - new Date(checkedInAt)) / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min`;
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return mins > 0 ? `${hours} hr ${mins} min` : `${hours} hr`;
  }

  return (
    <div style={{ flex: 1 }}>
      <div className="staff-container">
        <div className="staff-header">
          <div>
            <h2>Patient Dashboard</h2>
            <div className="welcome">Welcome, {staff.name}</div>
          </div>
          <button className="btn btn-secondary" style={{ width: "auto", padding: "8px 16px" }} onClick={onLogout}>
            Log Out
          </button>
        </div>

        {error && <p className="error-msg">{error}</p>}

        {loading ? (
          <p style={{ color: "#64748B", textAlign: "center", padding: "40px" }}>Loading patients...</p>
        ) : patients.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px", color: "#94A3B8" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>📋</div>
            <p>No patients scheduled.</p>
          </div>
        ) : (
          <div className="patient-table">
            <div className="patient-table-header">
              <span>Patient</span>
              <span>Visit Type</span>
              <span>Appt. Time</span>
              <span>Triage</span>
              <span>Intake</span>
              <span>Wait Time</span>
            </div>
            {patients.map(({ patient, appointment, intake_complete, latest_intake }) => (
              <div
                key={patient.id}
                className="patient-row"
                onClick={() => onSelectPatient(patient.id)}
              >
                <div>
                  <div className="patient-name-cell" style={{ color: "#1E40AF", textDecoration: "underline" }}>{patient.name}</div>
                  <div className="patient-dob">DOB: {formatDob(patient.dob)}</div>
                </div>
                <div className="cell">{appointment.type}</div>
                <div className="cell">{formatApptTime(appointment.time)}</div>
                <div className="cell">
                  {latest_intake?.triage_level ? (
                    <span className={`badge badge-triage-${latest_intake.triage_level}`}>
                      {latest_intake.triage_level === "immediate" ? "Immediate" : latest_intake.triage_level === "urgent" ? "Urgent" : "Routine"}
                    </span>
                  ) : (
                    <span style={{ fontSize: "13px", color: "#94A3B8" }}>Pending</span>
                  )}
                </div>
                <div className="cell" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className={`badge ${intake_complete ? "badge-complete" : "badge-pending"}`}>
                    {intake_complete ? "Complete" : "Pending"}
                  </span>
                  <span style={{ color: "#1E40AF", fontWeight: 600, fontSize: "18px" }}>›</span>
                </div>
                <div className="cell">
                  {appointment.checked_in_at ? (
                    <span style={{ fontSize: "13px", fontWeight: 600, color: getWaitTime(appointment.checked_in_at) && parseInt(getWaitTime(appointment.checked_in_at)) > 30 ? "#DC2626" : "#065F46" }}>
                      {getWaitTime(appointment.checked_in_at)}
                    </span>
                  ) : (
                    <span style={{ fontSize: "13px", color: "#94A3B8" }}>Not checked in</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
