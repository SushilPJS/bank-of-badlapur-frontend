import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthVisualPanel from "../components/AuthVisualPanel.jsx";
import { IconSpark } from "../components/icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/auth.css";

export default function RegisterPage() {
  const { register, user } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    navigate("/dashboard", { replace: true });
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      await register(username, email, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(Array.isArray(detail) ? detail.map((d) => d.message).join(" ") : detail || "Registration failed. Please try again.");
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
              <IconSpark width="14" height="14" /> Get Started
            </>
          }
          heading="Join Bank of Badlapur today."
          subtitle="Create your free account to securely manage and upload your banking documents online."
          points={[
            "Free & instant account setup",
            "Upload PDF, Word, Excel & CSV files",
            "Manage everything from one dashboard",
          ]}
        />

        <form className="auth-form-panel" onSubmit={handleSubmit}>
          <h1>Create your account</h1>
          <p className="muted">It only takes a minute.</p>

          {error && <p className="alert alert-error">{error}</p>}

          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              minLength={3}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={10}
              required
            />
          </label>

          <label>
            Confirm password
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              minLength={10}
              required
            />
          </label>

          <p className="muted small">At least 10 characters, with upper-case, lower-case and a number.</p>

          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"}
          </button>

          <p className="muted small auth-switch-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
