const MESSAGE = "This Website is created for Testing/Audit purpose by Sushil Surwade";
const REPEATS = 6;

// Two identical, side-by-side copies of the repeated message. The track
// scrolls exactly -50% (one full copy's width) and jumps back, which reads
// as a seamless, endless loop regardless of viewport width.
function BannerHalf() {
  return (
    <div className="audit-banner-half" aria-hidden="true">
      {Array.from({ length: REPEATS }).map((_, i) => (
        <span key={i}>{MESSAGE}</span>
      ))}
    </div>
  );
}

export default function AuditBanner() {
  return (
    <div className="audit-banner" role="note">
      {/* One static, non-animated instance for screen readers/reduced-motion users. */}
      <span className="sr-only">{MESSAGE}</span>
      <div className="audit-banner-track">
        <BannerHalf />
        <BannerHalf />
      </div>
    </div>
  );
}
