import { useRef } from "react";

// A horizontally-scrolling, scroll-snapping card row with arrow controls.
// Touch devices get native swipe; desktop gets arrow buttons plus a wheel
// translation so a plain vertical scroll gesture also moves the row.
export default function HScroll({ children, label, className = "" }) {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-card]");
    const amount = (card?.offsetWidth || 320) + 20;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      trackRef.current?.scrollBy({ left: event.deltaY, behavior: "auto" });
      event.preventDefault();
    }
  };

  return (
    <div className={`hscroll ${className}`}>
      <div className="hscroll-track" ref={trackRef} role="list" aria-label={label} onWheel={handleWheel}>
        {children}
      </div>
      <div className="hscroll-arrows">
        <button type="button" className="icon-btn" onClick={() => scrollByCard(-1)} aria-label={`Scroll ${label} left`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <button type="button" className="icon-btn" onClick={() => scrollByCard(1)} aria-label={`Scroll ${label} right`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
