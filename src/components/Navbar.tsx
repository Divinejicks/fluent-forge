import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "../assets/logo.jpeg";

export default function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const navLinks = (
    <>
      <Link
        to="/"
        className="hover:text-secondary transition"
        onClick={() => setOpen(false)}
      >
        {t("nav.home")}
      </Link>

      <Link
        to="/contact"
        className="hover:text-secondary transition"
        onClick={() => setOpen(false)}
      >
        {t("nav.contact")}
      </Link>
    </>
  );

  return (
    <nav className="bg-white text-primary">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="FluentForge logo"
            className="h-20 w-20 object-contain "
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks}
          <LanguageSwitcher />
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden flex flex-col gap-1"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          <span
            className={`h-0.5 w-6 bg-primary transition ${
              open ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-primary transition ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-primary transition ${
              open ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white text-primary overflow-hidden transition-all duration-300 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-6 py-4 border-t border-white/20">
          {navLinks}
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
}
