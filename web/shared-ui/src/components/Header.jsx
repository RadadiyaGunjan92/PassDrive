
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Packages", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-racing text-xl font-bold text-white shadow-md">
            P
          </span>

          <span className="text-xl font-extrabold tracking-tight text-racing">
            Pass<span className="text-gold">Drive</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;

            return (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-semibold transition-colors duration-200 hover:text-gold ${
                  isActive
                    ? "text-gold"
                    : "text-gray-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Call Button */}
        <div className="hidden md:block">
          <a
            href="tel:02033717755"
            className="rounded-lg bg-racing px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-gold"
          >
            Call Us: 020 3371 7755
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-200 p-2 text-racing transition hover:border-gold hover:text-gold md:hidden"
        >
          <span className="text-2xl">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-5 py-4 shadow-lg md:hidden">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;

            return (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-lg px-4 py-3 font-medium transition ${
                  isActive
                    ? "bg-racing-light text-gold"
                    : "text-racing hover:bg-racing-light hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <a
            href="tel:02033717755"
            className="mt-3 block rounded-lg bg-racing px-4 py-3 text-center font-semibold text-white transition hover:bg-gold"
          >
            Call Us: 020 3371 7755
          </a>
        </nav>
      )}
    </header>
  );
}
