"use client";

import Link from "next/link";
import { FadeIn, Stagger } from "@/components/Motion";
import { useLanguage } from "@/components/LanguageProvider";

export default function ProjectsPage() {
  const { t } = useLanguage();

  const PROJECTS = [
    {
      href: "/du-an/he-thong-kho",
      tag: t("projects.p1.tag"),
      period: t("projects.p1.period"),
      title: t("projects.p1.title"),
      desc: t("projects.p1.desc"),
      stack: ["Java Web (Servlet)", "SQL Server", "Git", "NetBeans", "draw.io"],
      artifacts: ["Use Case Diagram", "Swimlane", "ERD"],
    },
    {
      href: "/du-an/ai-agent-pm",
      tag: t("projects.p2.tag"),
      period: t("projects.p2.period"),
      title: t("projects.p2.title"),
      desc: t("projects.p2.desc"),
      stack: ["User Story", "SRS", "Flowchart", "Functional Review"],
      artifacts: ["User Story", "SRS", "Flowchart"],
    },
    {
      href: "/du-an/tui-mu-thuc-pham",
      tag: t("projects.p3.tag"),
      period: t("projects.p3.period"),
      title: t("projects.p3.title"),
      desc: t("projects.p3.desc"),
      stack: ["SRS", "Use Case", "Sequence", "Swimlane", "ERD", "Wireframe"],
      artifacts: ["SRS", "Swimlane", "Sequence", "ERD", "Wireframe"],
    },
  ].reverse(); // mới nhất lên đầu

  return (
    <div className="container-page py-16 md:py-20">
      <FadeIn>
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-3">
          {t("projects.label")}
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
          {t("projects.title")}
        </h1>
        <p className="text-[var(--ink-soft)] max-w-xl leading-relaxed">
          {t("projects.desc")}
        </p>
      </FadeIn>

      <Stagger className="mt-12 space-y-6">
        {PROJECTS.map((p, i) => (
          <FadeIn key={p.href}>
            <Link
              href={p.href}
              className="card-hover group block rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 md:p-9"
            >
              <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 items-start">
                <span className="font-mono-tag text-xs text-[var(--ink-faint)] pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex items-center gap-3 flex-wrap mb-3">
                    <span className="font-mono-tag text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--secondary)]">
                      {p.tag.toUpperCase()}
                    </span>
                    <span className="text-xs text-[var(--ink-faint)]">{p.period}</span>
                  </div>
                  <h2 className="font-display text-xl md:text-2xl font-semibold group-hover:text-[var(--primary)] transition-colors">
                    {p.title}
                  </h2>
                  <p className="text-sm text-[var(--ink-soft)] leading-relaxed mt-3 max-w-2xl">
                    {p.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="tech-badge px-2.5 py-1 rounded-full border border-transparent bg-[var(--surface-2)] text-[11px] font-medium text-[var(--ink-soft)] font-mono-tag"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="hidden md:flex flex-col items-end gap-1 pt-1">
                  <span className="text-xs text-[var(--ink-faint)] font-mono-tag">{t("projects.artifacts")}</span>
                  {p.artifacts.map((a) => (
                    <span key={a} className="text-xs text-[var(--ink-soft)] font-medium">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </Stagger>
    </div>
  );
}