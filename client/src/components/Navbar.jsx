import { useState, useEffect } from "react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Case studies" },
  { href: "#automations", label: "Automations" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const CALENDLY = "https://calendly.com/johnlestercamit/let-s-meet";

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header
      className={`nav ${scrolled ? "scrolled" : ""}`}
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <nav className="wrap nav-inner" aria-label="Primary navigation">
        <a href="#hero" className="brand" aria-label="John Lester Camit, home">
          <span className="brand-mark" aria-hidden="true">JL</span>
          <span className="brand-name">John Lester Camit</span>
        </a>

        <ul id="primary-navigation" className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav-mobile-only">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              Book an intro call <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <a className="btn btn-sm nav-desktop-only" href={CALENDLY} target="_blank" rel="noopener noreferrer">
            Book an intro call <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className={`icon-btn menu-btn ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
