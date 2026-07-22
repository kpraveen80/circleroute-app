import { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName) {
      onLogin(trimmedName);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <img src="/app-icon.png" alt="CircleRoute" className="login-icon" />
        <h1 className="login-title">CircleRoute</h1>
        <p className="login-subtitle">
          A private trusted-circle utility — neighbors helping neighbors, quietly and safely.
        </p>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="login-input"
            autoFocus
            required
            maxLength={24}
          />
          <p className="login-helper">Enter your name and we’ll start the guided demo automatically.</p>
          <button type="submit" className="login-btn">
            Continue to Demo
          </button>
        </form>
        <p className="login-footer">
          This is a demo experience. No data is saved or shared.
        </p>
      </div>
    </div>
  );
}
