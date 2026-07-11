export default function LanguageSelector({ onSelect }) {
  return (
    <div className="screen">
      <div className="card" style={{ textAlign: "center" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🏥</div>
        <h2 style={{ marginBottom: "6px" }}>Welcome to MedCheck</h2>
        <p className="description">Please select your preferred language to continue.</p>
        <div className="lang-grid">
          <div className="lang-card" onClick={() => onSelect("en")}>
            <div className="lang-name">English</div>
          </div>
          <div className="lang-card" onClick={() => onSelect("es")}>
            <div className="lang-name">Spanish (Español)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
