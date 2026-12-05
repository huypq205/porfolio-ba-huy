"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

type SectionItem = { id: string; label: string };

interface CaseStudyNavProps {
  sections?: SectionItem[];
}

export default function CaseStudyNav({ sections }: CaseStudyNavProps) {
  const { t } = useLanguage();
  const [active, setActive] = useState("vai-tro");

  const defaultSections: SectionItem[] = [
    { id: "vai-tro", label: t("cs.role") },
    { id: "quy-trinh", label: t("cs.process") },
    { id: "use-case", label: t("cs.useCaseDiagram") },
    { id: "use-case-tieu-bieu", label: t("cs.useCaseFeatured") },
    { id: "mockup", label: t("cs.mockup") },
    { id: "ket-qua", label: t("cs.outcomes") },
  ];

  const currentSections = sections || defaultSections;

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    currentSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [currentSections]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Desktop: sticky sidebar */}
      <nav className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-0">
        {currentSections.map((s, i) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className="group flex items-center gap-3 py-2 text-left"
          >
            <div className="flex flex-col items-center">
              <div
                className="w-2.5 h-2.5 rounded-full border-2 transition-all duration-300"
                style={{
                  borderColor: active === s.id ? "var(--primary)" : "var(--line-strong)",
                  background: active === s.id ? "var(--primary)" : "transparent",
                  transform: active === s.id ? "scale(1.3)" : "scale(1)",
                }}
              />
              {i < currentSections.length - 1 && (
                <div
                  className="w-px mt-0 transition-all duration-500"
                  style={{
                    height: "32px",
                    background: active === s.id ? "var(--primary)" : "var(--line)",
                  }}
                />
              )}
            </div>
            <span
              className="text-xs font-medium transition-all duration-300 whitespace-nowrap opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0"
              style={{ color: active === s.id ? "var(--primary)" : "var(--ink-faint)" }}
            >
              {s.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Mobile: sticky top bar */}
      <nav className="lg:hidden sticky top-16 z-40 bg-[var(--bg)]/90 backdrop-blur border-b border-[var(--line)] overflow-x-auto">
        <div className="flex gap-0 px-4 min-w-max">
          {currentSections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className="relative px-3 py-3 text-xs font-medium whitespace-nowrap transition-colors"
              style={{ color: active === s.id ? "var(--primary)" : "var(--ink-faint)" }}
            >
              {s.label}
              {active === s.id && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  style={{ background: "var(--primary)" }}
                />
              )}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}