import { useCallback, useEffect, useRef, useState } from "react";

const AUTO_ADVANCE_MS = 5000;

export default function HeroCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    reduceMotionRef.current = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }, []);

  const goTo = useCallback((i) => setIndex((i + slides.length) % slides.length), [slides.length]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || reduceMotionRef.current || slides.length <= 1) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <div
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Bank of Badlapur highlights"
    >
      <div className="hero-carousel-track">
        {slides.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`hero-carousel-slide${i === index ? " active" : ""}`}
            loading={i === 0 ? "eager" : "lazy"}
            aria-hidden={i !== index}
          />
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button type="button" className="hero-carousel-arrow hero-carousel-arrow-prev" onClick={prev} aria-label="Previous slide">
            ‹
          </button>
          <button type="button" className="hero-carousel-arrow hero-carousel-arrow-next" onClick={next} aria-label="Next slide">
            ›
          </button>

          <div className="hero-carousel-dots">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                className={`hero-carousel-dot${i === index ? " active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
