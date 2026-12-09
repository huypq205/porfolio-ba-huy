"use client";

import Link from "next/link";
import { FadeIn, Stagger, MagneticButton } from "@/components/Motion";
import FlowDiagram from "@/components/FlowDiagram";
import Counter from "@/components/Counter";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();

  const STATS = [
    { end: 8.45, decimals: 2, suffix: "", label: t("home.stats.gpa") },
    { end: 5, decimals: 0, suffix: "", label: t("home.stats.semesters") },
    { end: 60, decimals: 0, suffix: "+", label: t("home.stats.mockups") },
  ];

  const PROJECTS = [
    {
      href: "/du-an/he-thong-kho",
      tag: t("projects.p1.tag"),
      period: t("projects.p1.period"),
      title: t("projects.p1.title"),
      desc: t("projects.p1.desc"),
      stack: ["Java Web", "SQL Server", "draw.io", "Git"],
    },
    {
      href: "/du-an/ai-agent-pm",
      tag: t("projects.p2.tag"),
      period: t("projects.p2.period"),
      title: t("projects.p2.title"),
      desc: t("projects.p2.desc"),
      stack: ["User Story", "Automation", "Flowchart"],
    },
    {
      href: "/du-an/tui-mu-thuc-pham",
      tag: t("projects.p3.tag"),
      period: t("projects.p3.period"),
      title: t("projects.p3.title"),
      desc: t("projects.p3.desc"),
      stack: ["SRS", "Swimlane", "Sequence", "ERD", "Wireframe"],
    },
  ].reverse(); // mới nhất lên đầu

  return (
    <div>
      {/* HERO */}
      <section className="container-page pt-16 md:pt-24 pb-10">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
            <FadeIn delay={0.1}>
              <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-4">
                {t("home.badge")}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="font-display text-[2.5rem] leading-[1.1] md:text-6xl md:leading-[1.05] font-semibold tracking-tight text-[var(--ink)]">
                <span className="text-[var(--primary)]">{t("home.title1")}</span>{" "}
                <span className="text-[var(--secondary)]">{t("home.title2")}</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-6 text-[var(--ink-soft)] text-lg leading-relaxed max-w-lg">
                {t("home.desc")}
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton>
                  <Link
                    href="/du-an"
                    className="btn-hover px-5 py-3 rounded-full bg-[var(--ink)] text-white text-sm font-semibold hover:bg-[var(--primary)] transition-colors"
                  >
                    {t("home.cta.projects")}
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link
                    href="/lien-he"
                    className="btn-hover px-5 py-3 rounded-full border border-[var(--line-strong)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                  >
                    {t("home.cta.contact")}
                  </Link>
                </MagneticButton>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.5}>
            <div className="img-hover rounded-2xl overflow-hidden border border-[var(--line)] aspect-[4/5]">
              <img
                src="/images/homepage3.jpg"
                alt="Phạm Quang Huy"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* STATS */}
      <section className="container-page py-14 border-t border-[var(--line)]">
        <Stagger className="grid grid-cols-3 gap-6">
          {STATS.map((stat) => (
            <FadeIn key={stat.label}>
              <div>
                <p className="stat-number font-display text-3xl md:text-4xl font-semibold text-[var(--ink)]">
                  <Counter end={stat.end} decimals={stat.decimals} suffix={stat.suffix} duration={2} />
                </p>
                <p className="text-sm text-[var(--ink-soft)] mt-1">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </Stagger>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="container-page py-14 border-t border-[var(--line)]">
        <FadeIn>
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
                {t("home.featured.label")}
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold">
                {t("home.featured.title")}
              </h2>
            </div>
            <Link
              href="/du-an"
              className="hidden md:block text-sm font-semibold text-[var(--ink-soft)] hover:text-[var(--primary)]"
            >
              {t("home.featured.viewAll")}
            </Link>
          </div>
        </FadeIn>

        <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <FadeIn key={p.href}>
              <Link
                href={p.href}
                className="card-hover group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-7 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)]">
                    {p.tag.toUpperCase()}
                  </span>
                  <span className="text-xs text-[var(--ink-faint)]">
                    {p.period}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold mb-2.5 group-hover:text-[var(--primary)] transition-colors">
                  {p.title}
                </h3>

                <p className="text-sm text-[var(--ink-soft)] leading-relaxed mb-5">
                  {p.desc}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="tech-badge px-2.5 py-1 rounded-full border border-transparent bg-[var(--surface-2)] text-[11px] font-medium text-[var(--ink-soft)] font-mono-tag"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Link>
            </FadeIn>
          ))}
        </Stagger>
      </section>

      {/* CTA STRIP */}
      <section className="container-page py-16 border-t border-[var(--line)]">
        <FadeIn>
          <div className="rounded-2xl bg-[var(--ink)] px-8 py-12 md:px-14 md:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-white">
                {t("home.cta2.title")}
              </h2>
              <p className="text-white/60 mt-2 max-w-md">
                {t("home.cta2.desc")}
              </p>
            </div>
            <MagneticButton>
              <Link
                href="/lien-he"
                className="shrink-0 px-6 py-3.5 rounded-full bg-white text-[var(--ink)] text-sm font-semibold hover:bg-[var(--accent)] transition-colors"
              >
                {t("home.cta2.btn")}
              </Link>
            </MagneticButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}