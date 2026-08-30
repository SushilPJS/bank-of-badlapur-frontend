import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel.jsx";
import PublicFooter from "../components/PublicFooter.jsx";
import PublicHeader from "../components/PublicHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import StatCounter from "../components/StatCounter.jsx";
import {
  IconArrowRight,
  IconBriefcase,
  IconBuilding,
  IconCard,
  IconCheckCircle,
  IconClock,
  IconDeposit,
  IconHome,
  IconLoan,
  IconLock,
  IconPiggyBank,
  IconShieldChart,
  IconUpload,
  IconUsers,
} from "../components/icons.jsx";
import "../styles/home.css";

const SERVICES = [
  {
    icon: IconPiggyBank,
    title: "Savings Accounts",
    description: "Zero-balance and premium savings accounts with attractive, inflation-beating interest rates.",
  },
  {
    icon: IconBriefcase,
    title: "Current Accounts",
    description: "Seamless day-to-day business transactions backed by dedicated relationship support.",
  },
  {
    icon: IconDeposit,
    title: "Fixed & Recurring Deposits",
    description: "Grow your savings steadily with flexible tenures and guaranteed, predictable returns.",
  },
  {
    icon: IconLoan,
    title: "Personal Loans",
    description: "Quick approvals for weddings, travel, medical needs and other life moments that matter.",
  },
  {
    icon: IconHome,
    title: "Home Loans",
    description: "Competitive interest rates and flexible repayment plans to help you own your dream home.",
  },
  {
    icon: IconCard,
    title: "Credit & Debit Cards",
    description: "Reward-rich cards accepted everywhere, backed by round-the-clock fraud monitoring.",
  },
  {
    icon: IconBuilding,
    title: "Business Banking",
    description: "Working capital, trade finance and payroll solutions built for growing enterprises.",
  },
  {
    icon: IconShieldChart,
    title: "Insurance & Investments",
    description: "Life, health and mutual fund options curated around your goals and risk appetite.",
  },
];

const WHY_US = [
  {
    icon: IconLock,
    title: "Bank-Grade Security",
    description: "HttpOnly session cookies, CSRF protection and encrypted password storage guard every login.",
  },
  {
    icon: IconUpload,
    title: "Fast & Paperless",
    description: "Upload KYC and application documents online in seconds — no branch queue required.",
  },
  {
    icon: IconClock,
    title: "Always Available",
    description: "Net banking and customer support designed to be there whenever you need them.",
  },
  {
    icon: IconUsers,
    title: "Trusted by Lakhs",
    description: "Decades of consistent, reliable service across savings, loans and business banking.",
  },
];

const GALLERY = [
  {
    src: "https://placehold.co/700x520/0b2545/f5c451?text=Modern+Branch+Interiors&font=roboto",
    alt: "Illustrative placeholder image of a modern bank branch interior",
    caption: "Comfortable, modern branches across the city",
  },
  {
    src: "https://placehold.co/700x520/16345e/ffffff?text=24x7+ATM+%26+Self-Service&font=roboto",
    alt: "Illustrative placeholder image of a 24x7 ATM kiosk",
    caption: "24×7 ATM & self-service banking kiosks",
  },
  {
    src: "https://placehold.co/700x520/071a33/c9a24b?text=Mobile+%26+Net+Banking&font=roboto",
    alt: "Illustrative placeholder image of the mobile banking app",
    caption: "Bank anytime, anywhere with our mobile & net banking app",
  },
];

const HERO_SLIDES = [
  {
    src: "/hero/bank-of-badlapur-banner-1.png",
    alt: "Bank of Badlapur — Aapke Sapno Ka Bharosemand Saathi. Personal banking, home loans, savings & investments and digital banking at our modern branch.",
  },
  {
    src: "/hero/bank-of-badlapur-banner-2.png",
    alt: "Bank of Badlapur relationship manager welcoming customers, highlighting personal banking, home loans, savings & investments and digital banking.",
  },
  {
    src: "/hero/bank-of-badlapur-banner-3.png",
    alt: "Bank of Badlapur — Progress built on trust. Personal banking, home loans, savings & investments and digital banking at our modern branch.",
  },
];

const DOCUMENT_TYPES = [
  { label: "PDF", tone: "pdf" },
  { label: "DOC", tone: "doc" },
  { label: "XLS", tone: "xls" },
  { label: "CSV", tone: "csv" },
];

export default function HomePage() {
  return (
    <div className="public-page" id="top">
      <PublicHeader />

      <section className="hero">
        <Reveal className="hero-slideshow-wrap">
          <HeroCarousel slides={HERO_SLIDES} />
        </Reveal>

        <Reveal className="hero-cta-row" delay={150}>
          <Link to="/login" className="btn btn-primary btn-large">
            Login to Net Banking
            <IconArrowRight width="18" height="18" />
          </Link>
          <a href="#services" className="btn btn-secondary-outline btn-large">
            Explore Our Services
          </a>
        </Reveal>
      </section>

      <section className="stats-bar">
        <div className="stats-bar-inner">
          <StatCounter value={27} suffix="+" label="Years of Trust" />
          <StatCounter value={12} suffix=" Lakh+" label="Happy Customers" />
          <StatCounter value={480} suffix="+" label="Branches & ATMs" />
          <StatCounter value={24} suffix="×7" label="Customer Support" />
        </div>
      </section>

      <section className="section testimonials-section">
        <Reveal>
          <img
            src="/marketing/bank-of-badlapur-testimonials.png"
            alt="Bank of Badlapur customers outside a branch, sharing five-star feedback on personal banking, home loans, savings & investments and digital banking, alongside our promise of secure banking, trust, customer-first service and shared progress."
            className="testimonials-image"
            loading="lazy"
          />
        </Reveal>
      </section>

      <section className="section" id="services">
        <Reveal as="div" className="section-heading">
          <span className="eyebrow eyebrow-dark">Banking Categories</span>
          <h2>Everything you need, under one roof</h2>
          <p className="muted">
            From everyday savings to business growth, explore the full range of banking
            products designed around you.
          </p>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <Reveal as="article" className="service-card" delay={i * 60} key={service.title}>
              <div className="service-icon">
                <service.icon width="26" height="26" />
              </div>
              <h3>{service.title}</h3>
              <p className="muted">{service.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="why-us">
        <Reveal as="div" className="section-heading">
          <span className="eyebrow eyebrow-dark">Why Bank With Us</span>
          <h2>Modern banking, built responsibly</h2>
        </Reveal>

        <div className="why-us-grid">
          {WHY_US.map((item, i) => (
            <Reveal as="div" className="why-us-card" delay={i * 60} key={item.title}>
              <div className="why-us-icon">
                <item.icon width="24" height="24" />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p className="muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section documents-section" id="documents">
        <div className="documents-inner">
          <Reveal className="documents-copy">
            <span className="eyebrow eyebrow-dark">Digital Document Center</span>
            <h2>Your documents, secured digitally</h2>
            <p className="muted">
              Skip the branch queue. Securely upload PDF, Word, Excel and CSV documents for
              KYC, loan applications and more — validated the moment you upload, and stored
              safely under your account.
            </p>
            <ul className="documents-checklist">
              <li>
                <IconCheckCircle width="18" height="18" /> Content-verified uploads, not just file names
              </li>
              <li>
                <IconCheckCircle width="18" height="18" /> Encrypted session, protected by CSRF safeguards
              </li>
              <li>
                <IconCheckCircle width="18" height="18" /> Access your documents anytime after logging in
              </li>
            </ul>
            <Link to="/login" className="btn btn-primary btn-large">
              Login to Upload Documents
              <IconArrowRight width="18" height="18" />
            </Link>
          </Reveal>

          <Reveal className="documents-art" delay={120} aria-hidden="true">
            {DOCUMENT_TYPES.map((doc, i) => (
              <div key={doc.label} className={`doc-badge doc-badge-${doc.tone}`} style={{ animationDelay: `${i * 0.3}s` }}>
                {doc.label}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section-alt" id="branches">
        <Reveal as="div" className="section-heading">
          <span className="eyebrow eyebrow-dark">Experience Bank of Badlapur</span>
          <h2>Banking you can walk into, and log into</h2>
          <p className="muted">
            Modern branches, always-on ATMs and a mobile app that keeps up with you.
          </p>
        </Reveal>

        <div className="gallery-grid">
          {GALLERY.map((item, i) => (
            <Reveal as="figure" className="gallery-card" delay={i * 80} key={item.caption}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <figcaption>{item.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <Reveal className="cta-band-inner">
          <h2>Ready to bank smarter?</h2>
          <p>Join thousands of customers managing accounts, loans and documents online.</p>
          <div className="cta-band-actions">
            <Link to="/register" className="btn btn-primary btn-large">
              Open an Account
              <IconArrowRight width="18" height="18" />
            </Link>
            <Link to="/login" className="btn btn-secondary-outline btn-large">
              Login to Net Banking
            </Link>
          </div>
        </Reveal>
      </section>

      <PublicFooter />
    </div>
  );
}
