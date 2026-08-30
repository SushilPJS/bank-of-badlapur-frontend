import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthVisualPanel from "../components/AuthVisualPanel.jsx";
import { IconLock } from "../components/icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/auth.css";

export default function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    navigate("/dashboard", { replace: true });
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(username, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <Link to="/" className="auth-back-link">
        ← Back to home
      </Link>

      <div className="auth-shell">
        <AuthVisualPanel
          eyebrow={
            <>
              <IconLock width="14" height="14" /> Secure Sign-In
            </>
          }
          heading="Welcome back to secure banking."
          subtitle="Access your accounts, uploaded documents and more — all in one place."
          points={[
            "Bank-grade encrypted sessions",
            "CSRF-protected, HttpOnly authentication",
            "24×7 access to your digital documents",
          ]}
        />

        <form className="auth-form-panel" onSubmit={handleSubmit}>
          <h1>Sign in to your account</h1>
          <p className="muted">Enter your credentials to continue.</p>

          {error && <p className="alert alert-error">{error}</p>}

          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </button>

          <p className="muted small auth-switch-link">
            New to Bank of Badlapur? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
