"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

const LINKS = [
  { href: "/", label: "nav.home" },
  { href: "/gioi-thieu", label: "nav.about" },
  { href: "/du-an", label: "nav.projects" },
  { href: "/ky-nang", label: "nav.skills" },
  { href: "/lien-he", label: "nav.contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const { t, language, changeLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141414]/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="none">
              <rect x="6" y="9" width="14" height="14" rx="3" stroke="white" strokeWidth="2" />
              <path d="M17 6 L23 12 L17 18 L11 12 Z" fill="#141414" stroke="var(--primary)" strokeWidth="2" />
            </svg>
            <span className="font-display font-semibold text-[15px] tracking-tight text-white group-hover:text-[var(--primary)] transition-colors">
              Phạm Quang Huy
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/15 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {t(link.label)}
              </Link>
            );
          })}

          {/* Language Switcher Desktop */}
          <div className="ml-3 flex items-center rounded-full bg-white/10 p-0.5 border border-white/15 text-xs font-mono-tag">
            <button
              type="button"
              onClick={() => changeLanguage("vi")}
              className={`px-2.5 py-1 rounded-full font-medium transition-all duration-200 ${
                language === "vi"
                  ? "bg-[var(--primary)] text-[#141414] font-semibold shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
              aria-label="Chuyển sang Tiếng Việt"
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => changeLanguage("en")}
              className={`px-2.5 py-1 rounded-full font-medium transition-all duration-200 ${
                language === "en"
                  ? "bg-[var(--primary)] text-[#141414] font-semibold shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
          </div>

          <a
            href="https://docs.google.com/document/d/1uB6GKEI255GyGvv5u4nORxRQCqPno4XKwsqL5Dg1J68/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 px-4 py-2 rounded-full text-sm font-semibold text-[#141414] bg-[var(--primary)] hover:bg-[var(--primary-dark)] transition-colors"
          >
            {t("nav.viewCV")}
          </a>
        </nav>

        {/* Mobile menu button & quick lang toggle */}
        <div className="flex md:hidden items-center gap-2">
          <div className="flex items-center rounded-full bg-white/10 p-0.5 border border-white/15 text-xs font-mono-tag">
            <button
              type="button"
              onClick={() => changeLanguage("vi")}
              className={`px-2 py-0.5 rounded-full font-medium transition-all duration-200 ${
                language === "vi"
                  ? "bg-[var(--primary)] text-[#141414] font-semibold"
                  : "text-white/60"
              }`}
              aria-label="Tiếng Việt"
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => changeLanguage("en")}
              className={`px-2 py-0.5 rounded-full font-medium transition-all duration-200 ${
                language === "en"
                  ? "bg-[var(--primary)] text-[#141414] font-semibold"
                  : "text-white/60"
              }`}
              aria-label="English"
            >
              EN
            </button>
          </div>

          <button
            className="p-2 -mr-2 text-white"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M3 6H19M3 11H19M3 16H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-white/10 bg-[#141414]">
          <div className="container-page py-3 flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/10"
              >
                {t(link.label)}
              </Link>
            ))}

            <a
              href="https://docs.google.com/document/d/1uB6GKEI255GyGvv5u4nORxRQCqPno4XKwsqL5Dg1J68/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#141414] bg-[var(--primary)] text-center"
            >
              {t("nav.viewCV")}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}