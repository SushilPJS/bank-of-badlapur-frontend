// Small set of hand-drawn line icons (no external icon library / network
// asset needed). Consistent 24x24 viewBox, currentColor stroke.
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconPiggyBank(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12c0-3.3 3.1-6 7-6 3 0 5.6 1.5 6.6 3.6L20 9v4l-2.2.4C17 15.8 14.6 17.5 11.5 17.9V20h-3v-2.3c-1-.3-1.9-.8-2.6-1.5L4 17v-3.2C4 13.2 4 12.6 4 12Z" />
      <circle cx="15" cy="10.5" r=".6" fill="currentColor" stroke="none" />
      <path d="M9 6.5 8 4M13 6 14 4" />
    </svg>
  );
}

export function IconBriefcase(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" />
      <path d="M3 12.5h18" />
    </svg>
  );
}

export function IconDeposit(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
      <path d="M3.5 9.5h17" />
      <path d="M8 3v3M16 3v3" />
      <path d="M12 13.2v4M9.8 15l2.2-2 2.2 2" />
    </svg>
  );
}

export function IconLoan(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v9M9.3 15c.3 1 1.3 1.7 2.7 1.7 1.7 0 2.7-.8 2.7-2 0-3-5.4-1.4-5.4-4.2 0-1.2 1-2 2.7-2 1.3 0 2.3.6 2.6 1.5" />
    </svg>
  );
}

export function IconHome(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9.5h12V10" />
      <path d="M10 19.5V14h4v5.5" />
    </svg>
  );
}

export function IconCard(props) {
  return (
    <svg {...base} {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.2" />
      <path d="M2.5 10h19" />
      <path d="M6 14.5h4" />
    </svg>
  );
}

export function IconBuilding(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="3" width="10" height="18" rx="1" />
      <rect x="14" y="9" width="6" height="12" rx="1" />
      <path d="M7 6.5h1M10.5 6.5h1M7 10h1M10.5 10h1M7 13.5h1M10.5 13.5h1M17 12.5h1M17 16h1" />
    </svg>
  );
}

export function IconShieldChart(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 5 6v5.5c0 4.6 3 7.7 7 9 4-1.3 7-4.4 7-9V6l-7-2.5Z" />
      <path d="M9 14.5V12M12 14.5v-4M15 14.5V10" />
    </svg>
  );
}

export function IconLock(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
      <path d="M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3" />
      <circle cx="12" cy="15.2" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconClock(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3.2 2" />
    </svg>
  );
}

export function IconUsers(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.7-3 2.8-4.8 5.5-4.8s4.8 1.8 5.5 4.8" />
      <circle cx="17" cy="9.5" r="2.3" />
      <path d="M15.8 14.5c2.1.3 3.6 1.9 4.1 4.2" />
    </svg>
  );
}

export function IconGlobe(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5Z" />
    </svg>
  );
}

export function IconPhone(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3.5h3l1.3 4-2 1.5a11 11 0 0 0 5.7 5.7l1.5-2 4 1.3v3a1.7 1.7 0 0 1-1.9 1.7A16.5 16.5 0 0 1 4.3 5.4 1.7 1.7 0 0 1 6 3.5Z" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconMapPin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />
    </svg>
  );
}

export function IconCheckCircle(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.3 12.3 11 15l5-6" />
    </svg>
  );
}

export function IconUpload(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 15.5V4.5M8 8.5 12 4l4 4.5" />
      <path d="M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

export function IconSpark(props) {
  return (
    <svg {...base} {...props}>
      <path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5Z" />
    </svg>
  );
}

/**
 * The bank's "ink stamp" seal: concentric rings with the bank name curved
 * along the top arc and the founding year across the middle — modelled on
 * the circular stamps used on Indian bank passbooks and cheques. Single
 * `currentColor` so callers can tint it (brass in the hero, oxblood on the
 * document badges).
 */
export function SealStamp(props) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" {...props}>
      <path id="seal-arc-top" d="M13 62a47 47 0 0 1 94 0" fill="none" stroke="none" />
      <circle cx="60" cy="62" r="50" strokeWidth="2" />
      <circle cx="60" cy="62" r="42" strokeWidth="1.2" strokeDasharray="2 4" />
      <text fontSize="7.6" fontWeight="700" letterSpacing="0.8" fill="currentColor" stroke="none">
        <textPath href="#seal-arc-top" startOffset="50%" textAnchor="middle">
          BANK OF BADLAPUR
        </textPath>
      </text>
      <line x1="34" y1="76" x2="86" y2="76" strokeWidth="1.2" />
      <text
        x="60"
        y="94"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.2"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
      >
        EST. 1998
      </text>
      <circle cx="60" cy="62" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Compact logomark derived from the seal: a rounded navy tile with a
 * concentric brass ring, used in the header/footer/auth panels in place of
 * a generic emoji. */
export function BrandMark(props) {
  return (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <rect x="1" y="1" width="38" height="38" rx="10" fill="var(--navy, #0b2545)" />
      <circle cx="20" cy="20" r="12" stroke="var(--gold, #c9a24b)" strokeWidth="1.6" />
      <circle cx="20" cy="20" r="7.5" stroke="var(--gold, #c9a24b)" strokeWidth="1.2" strokeDasharray="1.6 2.6" />
      <circle cx="20" cy="20" r="2" fill="var(--gold, #c9a24b)" />
    </svg>
  );
}

const socialPaths = {
  facebook: "M14 21v-7h2.3l.4-3H14V9.2c0-.9.3-1.5 1.6-1.5H17V5.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.5H8.5v3H11v7Z",
  twitter:
    "M20 6.4c-.6.3-1.3.5-2 .6a3.5 3.5 0 0 0 1.5-1.9c-.7.4-1.4.7-2.2.9a3.4 3.4 0 0 0-5.9 3.1A9.8 9.8 0 0 1 4.3 5.6a3.4 3.4 0 0 0 1 4.6c-.5 0-1-.2-1.5-.4v.1c0 1.7 1.2 3 2.8 3.4-.5.1-1 .1-1.5 0 .4 1.4 1.7 2.4 3.2 2.4A6.9 6.9 0 0 1 3 17.1a9.7 9.7 0 0 0 5.3 1.6c6.3 0 9.8-5.3 9.8-9.9v-.4c.7-.5 1.3-1.1 1.8-1.9Z",
  linkedin: "M4.8 8.3h3v11H4.8ZM6.3 4a1.7 1.7 0 1 1 0 3.5A1.7 1.7 0 0 1 6.3 4ZM10.5 8.3h2.9v1.5h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7v6.4h-3v-5.7c0-1.4 0-3.1-1.9-3.1-2 0-2.3 1.5-2.3 3v5.8h-3Z",
  instagram:
    "M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm4 4.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm4.6-1.1a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z",
};

export function IconSocial({ name, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d={socialPaths[name]} />
    </svg>
  );
}
