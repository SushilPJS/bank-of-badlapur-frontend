import { Link } from "react-router-dom";
import { BrandMark, IconMail, IconMapPin, IconPhone, IconSocial } from "./icons.jsx";

export default function PublicFooter() {
  return (
    <footer className="public-footer" id="contact">
      <div className="public-footer-inner">
        <div className="footer-col footer-brand-col">
          <div className="public-brand footer-brand">
            <BrandMark className="public-brand-mark" />
            <span>Bank of Badlapur</span>
          </div>
          <p className="muted">
            Secure, modern banking for individuals and businesses — built on
            trust since 1998.
          </p>
          <div className="footer-social">
            <a aria-label="Facebook" href="#top">
              <IconSocial name="facebook" width="18" height="18" />
            </a>
            <a aria-label="Twitter" href="#top">
              <IconSocial name="twitter" width="18" height="18" />
            </a>
            <a aria-label="LinkedIn" href="#top">
              <IconSocial name="linkedin" width="18" height="18" />
            </a>
            <a aria-label="Instagram" href="#top">
              <IconSocial name="instagram" width="18" height="18" />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Banking</h3>
          <span>Savings Accounts</span>
          <span>Current Accounts</span>
          <span>Fixed Deposits</span>
          <span>Personal &amp; Home Loans</span>
          <span>Credit &amp; Debit Cards</span>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <span>About Us</span>
          <span>Careers</span>
          <span>Press &amp; News</span>
          <a href="#why-us">Why Bank With Us</a>
        </div>

        <div className="footer-col">
          <h3>Get in touch</h3>
          <span className="footer-contact-line">
            <IconMapPin width="16" height="16" /> Badlapur, Maharashtra, India
          </span>
          <span className="footer-contact-line">
            <IconPhone width="16" height="16" /> 1800-123-4567 (Toll-free)
          </span>
          <span className="footer-contact-line">
            <IconMail width="16" height="16" /> support@bankofbadlapur.example
          </span>
          <Link to="/login" className="footer-login-link">
            Login to Net Banking →
          </Link>
        </div>
      </div>

      <div className="public-footer-bottom">
        <p>© {new Date().getFullYear()} Bank of Badlapur. All rights reserved.</p>
        <p className="muted small">
          Bank of Badlapur is a fictional institution created for demonstration purposes only.
        </p>
      </div>
    </footer>
  );
}
