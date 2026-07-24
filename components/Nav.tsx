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
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <rect x="1.5" y="9" width="12" height="12" rx="3" className="node-process" />
            <path
              d="M13.5 15 L21 15 M21 15 L17.5 11.5 M21 15 L17.5 18.5"
              stroke="var(--primary)"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover:translate-x-0.5"
            />
            <circle cx="25.5" cy="15" r="3" fill="var(--secondary)" />
          </svg>
          <span className="font-display font-semibold text-[15px] tracking-tight">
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
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--ink-soft)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="/cv-pham-quang-huy.pdf"
            className="ml-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-[var(--primary)] hover:bg-[var(--primary-dark)] transition-colors"
          >
            Tải CV
          </a>
        </nav>

        <button
          className="md:hidden p-2 -mr-2 text-[var(--ink)]"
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

      {open && (
        <nav className="md:hidden border-t border-[var(--line)] bg-[var(--bg)]">
          <div className="container-page py-3 flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--ink-soft)] hover:bg-[var(--surface-2)]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/cv-pham-quang-huy.pdf"
              className="mt-1 px-3 py-2.5 rounded-lg text-sm font-semibold text-white bg-[var(--primary)] text-center"
            >
              Tải CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
