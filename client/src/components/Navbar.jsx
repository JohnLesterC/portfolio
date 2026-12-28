import { useState, useEffect } from "react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Selected work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const CALENDLY = "https://calendly.com/johnlestercamit/let-s-meet";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`nav ${scrolled ? "scrolled" : ""}`}
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <nav className="wrap nav-inner" aria-label="Primary navigation">
        <a href="#hero" className="brand">John Lester Camit</a>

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
          <a className="btn btn-primary btn-sm nav-desktop-only" href={CALENDLY} target="_blank" rel="noopener noreferrer">
            Book an intro call <span aria-hidden="true">↗</span>
          </a>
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
