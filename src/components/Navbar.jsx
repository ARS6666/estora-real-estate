import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="es-navbar">
      <div className="es-navbar-inner">
        <a href="#home" className="es-logo">
          ESTORA<span>.</span>
        </a>

        <nav className={`es-nav ${menuOpen ? "es-nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="es-nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="es-nav-cta">
          Get in touch
          <ArrowUpRight size={16} />
        </a>

        <button
          className="es-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}