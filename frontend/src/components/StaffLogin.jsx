import { useState } from "react";

export default function StaffLogin({ onLogin, onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/staff/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        setError("Invalid username or password. Please try again.");
        return;
      }
      const data = await res.json();
      onLogin(data.staff);
    } catch {
      setError("Connection error. Please check the server is running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="screen">
      <div className="card">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
        <h2>Staff Login</h2>
        <p className="description">Enter your clinic credentials to access the staff dashboard.</p>
        <p style={{ fontSize: "13px", color: "#64748B", marginBottom: "20px", background: "#F8FAFC", padding: "10px 14px", borderRadius: "8px" }}>
          Demo credentials: <strong>dr.patel</strong> / <strong>clinic123</strong>
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !username || !password}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
