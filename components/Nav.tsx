"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/du-an", label: "Dự án" },
  { href: "/ky-nang", label: "Kỹ năng" },
  { href: "/lien-he", label: "Liên hệ" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141414]/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" fill="none">
            <rect x="6" y="9" width="14" height="14" rx="3" stroke="white" strokeWidth="2" />
            <path d="M17 6 L23 12 L17 18 L11 12 Z" fill="#141414" stroke="var(--primary)" strokeWidth="2" />
          </svg>
          <span className="font-display font-semibold text-[15px] tracking-tight text-white">
            Phạm Quang Huy
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${active
                  ? "bg-white/15 text-white"
                  : "text-white/50 hover:text-white hover:bg-white/10"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}

          <a href="https://docs.google.com/document/d/1uB6GKEI255GyGvv5u4nORxRQCqPno4XKwsqL5Dg1J68/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="ml-2 px-4 py-2 rounded-full text-sm font-semibold text-[#141414] bg-[var(--primary)] hover:bg-[var(--primary-dark)] transition-colors">Xem CV</a>
        </nav>

        <button
          className="md:hidden p-2 -mr-2 text-white"
          onClick={() => setOpen(!open)}
          aria-label="Mở menu"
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

      {
        open && (
          <nav className="md:hidden border-t border-white/10 bg-[#141414]">
            <div className="container-page py-3 flex flex-col gap-1">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-white/50 hover:text-white hover:bg-white/10"
                >
                  {link.label}
                </Link>
              ))}

              <a href="https://docs.google.com/document/d/1uB6GKEI255GyGvv5u4nORxRQCqPno4XKwsqL5Dg1J68/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="mt-1 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#141414] bg-[var(--primary)] text-center">Xem CV</a>
            </div>
          </nav >
        )
      }
    </header >
  );
}