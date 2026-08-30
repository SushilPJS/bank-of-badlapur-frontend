import { Link } from "react-router-dom";
import { BrandMark, IconCheckCircle, SealStamp } from "./icons.jsx";
import "../styles/auth.css";

export default function AuthVisualPanel({ eyebrow, heading, subtitle, points }) {
  return (
    <div className="auth-visual">
      <Link to="/" className="auth-visual-brand">
        <BrandMark width="28" height="28" />
        Bank of Badlapur
      </Link>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{heading}</h2>
      <p>{subtitle}</p>
      <ul className="auth-visual-points">
        {points.map((point) => (
          <li key={point}>
            <IconCheckCircle width="17" height="17" />
            {point}
          </li>
        ))}
      </ul>
      <SealStamp className="auth-visual-seal" aria-hidden="true" />
      <div className="auth-visual-blob" aria-hidden="true" />
    </div>
  );
}
