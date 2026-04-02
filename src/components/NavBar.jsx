import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isSurakshit = location.pathname.includes("surakshit");

  // Add a slight shadow when scrolling down
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = isSurakshit
    ? [
        { name: "Home", href: "#home" },
        { name: "Problem", href: "#problem" },
        { name: "Approach", href: "#solution" },
        { name: "PMSBY", href: "#scheme" },
        { name: "Impact", href: "#impact" },
      ]
    : [
        { name: "About", href: "#about" },
        { name: "Problem", href: "#problem" },
        { name: "Solution", href: "#solution" },
        { name: "Impact", href: "#impact" },
        { name: "Field Work", href: "#field" },
        { name: "Proof", href: "#proof" },
        {
          name: "Surakshit Mazdoor",
          href: "/surakshit-mazdoor",
          isRoute: true,
        },
      ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-4 pt-4 pb-2 transition-all duration-300">
      <div className="max-w-[90rem] mx-auto">
        <div
          className={`bg-white/70 backdrop-blur-2xl border border-white/60 rounded-3xl px-6 py-4 flex items-center justify-between transition-all duration-500 ${
            scrolled ? "shadow-[0_10px_40px_rgba(31,38,135,0.1)]" : "shadow-sm"
          }`}
        >
          <Link to="/" className="flex items-center gap-4 group">
            {/* LOGO CONTAINER */}
            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center overflow-hidden p-1 border border-slate-200/80 group-hover:scale-105 group-hover:shadow-md transition-all duration-300">
              <img
                src={isSurakshit ? "/images/logo-copy.png" : "/images/logo.png"}
                alt={
                  isSurakshit ? "Surakshit Mazdoor Logo" : "Skill Passbook Logo"
                }
                className="w-full h-full object-contain"
              />
            </div>

            <div>
              <h2 className="font-black text-slate-900 text-lg leading-tight tracking-tight">
                {isSurakshit ? "Surakshit Mazdoor" : "Skill Passbook"}
              </h2>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                {isSurakshit ? "By Skill Passbook" : "Recognising Skill"}
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-8">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                </a>
              )
            )}
            {!isSurakshit && (
              <a
                href="#contact"
                className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-full shadow-lg hover:bg-slate-800 hover:scale-105 hover:shadow-[0_10px_20px_rgba(15,23,42,0.2)] transition-all"
              >
                Partner With Us
              </a>
            )}
            {isSurakshit && (
              <Link
                to="/"
                className="px-6 py-3 bg-white border border-slate-200 text-slate-900 text-sm font-bold rounded-full hover:bg-slate-50 transition-all"
              >
                ← Back
              </Link>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="xl:hidden p-2 bg-slate-100 rounded-xl text-slate-700 hover:bg-slate-200 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="xl:hidden absolute top-24 left-4 right-4 bg-white/90 backdrop-blur-3xl border border-white/60 shadow-[0_20px_40px_rgba(0,0,0,0.1)] rounded-[2rem] p-4 flex flex-col gap-2 animate-fade-in-up">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="p-4 bg-slate-50/50 hover:bg-slate-100 rounded-2xl font-bold text-slate-700 transition-colors"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="p-4 bg-slate-50/50 hover:bg-slate-100 rounded-2xl font-bold text-slate-700 transition-colors"
                >
                  {link.name}
                </a>
              )
            )}
            {!isSurakshit && (
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="p-4 bg-indigo-600 text-white text-center rounded-2xl font-bold mt-2"
              >
                Partner With Us
              </a>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
