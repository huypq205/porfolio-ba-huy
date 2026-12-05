"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FadeIn, Stagger } from "@/components/Motion";
import Counter from "@/components/Counter";
import { useLanguage } from "@/components/LanguageProvider";

export default function AiAgentCaseStudy() {
  const { t } = useLanguage();
  const [active, setActive] = useState("vai-tro");

  const SECTIONS = [
    { id: "vai-tro", label: t("cs.role") },
    { id: "mau-tai-lieu", label: t("cs.docSample") },
    { id: "ket-qua", label: t("cs.outcomes") },
    { id: "hoc-duoc", label: t("cs.lessons") },
  ];

  const RESPONSIBILITIES = [
    {
      title: t("ai.r1.title"),
      desc: t("ai.r1.desc"),
    },
    {
      title: t("ai.r2.title"),
      desc: t("ai.r2.desc"),
    },
    {
      title: t("ai.r3.title"),
      desc: t("ai.r3.desc"),
    },
    {
      title: t("ai.r4.title"),
      desc: t("ai.r4.desc"),
    },
  ];

  const OUTCOMES = [
    { end: 3, suffix: "", decimals: 0, label: t("ai.outcomes.o1") },
    { end: 4, suffix: "x", decimals: 0, label: t("ai.outcomes.o2") },
    { end: 30, suffix: "+", decimals: 0, label: t("ai.outcomes.o3") },
  ];

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [SECTIONS]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      {/* Desktop sidebar */}
      <nav className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col">
        {SECTIONS.map((s, i) => (
          <button key={s.id} onClick={() => scrollTo(s.id)} className="group flex items-start gap-3 py-1.5 text-left">
            <div className="flex flex-col items-center mt-0.5">
              <div
                className="w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 shrink-0"
                style={{
                  borderColor: active === s.id ? "var(--primary)" : "var(--line-strong)",
                  background: active === s.id ? "var(--primary)" : "transparent",
                  transform: active === s.id ? "scale(1.3)" : "scale(1)",
                }}
              />
              {i < SECTIONS.length - 1 && (
                <div
                  className="w-px h-7 transition-colors duration-500"
                  style={{ background: active === s.id ? "var(--primary)" : "var(--line)" }}
                />
              )}
            </div>
            <span
              className="text-[11px] font-medium transition-all duration-300 leading-tight max-w-[120px]"
              style={{ color: active === s.id ? "var(--primary)" : "var(--ink-faint)" }}
            >
              {s.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Mobile top bar */}
      <nav className="xl:hidden sticky top-16 z-40 bg-[var(--bg)]/90 backdrop-blur border-b border-[var(--line)] overflow-x-auto">
        <div className="flex px-4 min-w-max">
          {SECTIONS.map((s) => (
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

      {/* HEADER */}
      <div className="container-page py-16 md:py-20">
        <FadeIn>
          <Link href="/du-an" className="text-sm font-medium text-[var(--ink-faint)] hover:text-[var(--primary)]">
            {t("projects.backAll")}
          </Link>
          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <span className="font-mono-tag text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--secondary)]">
              {t("ai.header.tag")}
            </span>
            <span className="text-xs text-[var(--ink-faint)]">{t("ai.header.period")}</span>
          </div>
          <h1 className="font-display text-3xl md:text-[2.75rem] leading-tight font-semibold tracking-tight mt-4 max-w-3xl">
            {t("ai.header.title")}
          </h1>
          <p className="text-[var(--ink-soft)] leading-relaxed max-w-2xl mt-5">
            {t("ai.header.desc")}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["User Story", "SRS", "Flowchart", "Functional Review"].map((tech) => (
              <span key={tech} className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)] font-mono-tag">
                {tech}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* VAI TRÒ */}
      <div id="vai-tro" className="container-page pb-16 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
            {t("ai.role.label")}
          </p>
        </FadeIn>
        <Stagger className="grid sm:grid-cols-2 gap-5">
          {RESPONSIBILITIES.map((r, i) => (
            <FadeIn key={r.title}>
              <div className="lift h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <span className="font-mono-tag text-xs text-[var(--ink-faint)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display font-semibold mt-2 mb-2">{r.title}</h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">{r.desc}</p>
              </div>
            </FadeIn>
          ))}
        </Stagger>
      </div>

      {/* MẪU TÀI LIỆU */}
      <div id="mau-tai-lieu" className="container-page pb-16 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            {t("ai.sample.label")}
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            {t("ai.sample.title")}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            {t("ai.sample.desc")}
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
            <div className="p-6 md:p-8">
              <span className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)]">
                {t("ai.sample.storyTag")}
              </span>
              <p className="mt-3 text-[var(--ink)] leading-relaxed">
                <span className="font-semibold">{t("ai.sample.role")}</span>,{" "}
                <span className="font-semibold">{t("ai.sample.iWant")}</span>{" "}
                {t("ai.sample.goal")}{" "}
                <span className="font-semibold">{t("ai.sample.soThat")}</span>{" "}
                {t("ai.sample.reason")}.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* KẾT QUẢ */}
      <div id="ket-qua" className="container-page pb-16 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
            {t("ai.outcomes.label")}
          </p>
        </FadeIn>
        <Stagger className="grid sm:grid-cols-3 gap-5">
          {OUTCOMES.map((o) => (
            <FadeIn key={o.label}>
              <div className="lift rounded-2xl bg-[var(--ink)] p-8">
                <p className="font-display text-3xl font-semibold text-white">
                  <Counter end={o.end} suffix={o.suffix} decimals={o.decimals} duration={2} />
                </p>
                <p className="text-sm text-white/60 mt-1">{o.label}</p>
              </div>
            </FadeIn>
          ))}
        </Stagger>
      </div>

      {/* ĐIỀU MÌNH HỌC ĐƯỢC */}
      <div id="hoc-duoc" className="container-page pb-24 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
            {t("ai.lessons.label")}
          </p>
          <div className="rounded-2xl bg-[var(--ink)] p-8 md:p-10">
            <p className="text-white/80 leading-relaxed max-w-2xl">
              {t("ai.lessons.text")}
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}