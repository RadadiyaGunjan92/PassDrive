
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Packages", href: "#packages" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-racing text-xl font-bold text-white">
            P
          </span>
          <span className="text-xl font-bold text-racing">
            Pass<span className="text-gold">Drive</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-gray-700 transition hover:text-racing"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="tel:02033717755"
            className="rounded-lg bg-racing px-5 py-3 text-sm font-semibold text-white transition hover:bg-racing-dark"
          >
            Call Us: 020 3371 7755
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-200 p-2 text-racing md:hidden"
        >
          <span className="text-2xl">{menuOpen ? "×" : "☰"}</span>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-gray-100 bg-white px-5 py-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-3 font-medium text-gray-700 hover:bg-racing-light hover:text-racing"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:02033717755"
            className="mt-3 block rounded-lg bg-racing px-4 py-3 text-center font-semibold text-white"
          >
            Call Us: 020 3371 7755
          </a>
        </nav>
      )}
    </header>
  );
}
