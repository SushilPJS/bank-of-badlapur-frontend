import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BrandMark } from "./icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicHeader() {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the viewport grows back to desktop size.
  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 640) setMenuOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navLinks = (
    <>
      <a href="#services" onClick={() => setMenuOpen(false)}>
        Banking
      </a>
      <a href="#why-us" onClick={() => setMenuOpen(false)}>
        Why Us
      </a>
      <a href="#documents" onClick={() => setMenuOpen(false)}>
        Digital Documents
      </a>
      <a href="#contact" onClick={() => setMenuOpen(false)}>
        Contact
      </a>
    </>
  );

  const authActions = user ? (
    <Link to="/dashboard" className="btn btn-primary btn-small">
      Go to Dashboard
    </Link>
  ) : (
    <>
      <Link to="/register" className="btn btn-secondary-outline btn-small">
        Register
      </Link>
      <Link to="/login" className="btn btn-primary btn-small">
        Login
      </Link>
    </>
  );

  return (
    <header className={`public-header${scrolled ? " scrolled" : ""}`}>
      <div className="public-header-inner">
        <Link to="/" className="public-brand">
          <BrandMark className="public-brand-mark" />
          <span>Bank of Badlapur</span>
        </Link>

        <nav className="public-nav">{navLinks}</nav>

        <div className="public-header-actions">{authActions}</div>

        <button
          type="button"
          className={`mobile-menu-toggle${menuOpen ? " open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-menu-links">{navLinks}</nav>
          <div className="mobile-menu-actions">{authActions}</div>
        </div>
      )}
    </header>
  );
}
