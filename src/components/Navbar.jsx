import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/content";

const RESUME_FILE = `${profile.name.replace(/\s+/g, "_")}_Resume.pdf`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <nav className="navbar__inner">
        <a href="#top" className="navbar__brand" onClick={closeMenu}>
          {profile.name}
        </a>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`navbar__bar ${menuOpen ? "is-open" : ""}`} />
        </button>

        <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
          {profile.resumeUrl && (
            <li>
              <a
                href={profile.resumeUrl}
                download={RESUME_FILE}
                className="navbar__cta"
                onClick={closeMenu}
              >
                Download PDF
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
