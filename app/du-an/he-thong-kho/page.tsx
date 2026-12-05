"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FadeIn, Stagger } from "@/components/Motion";
import Counter from "@/components/Counter";
import UseCaseAccordion, { type UseCaseData } from "@/components/UseCaseAccordion";
import { useLanguage } from "@/components/LanguageProvider";

export default function WarehouseCaseStudy() {
  const { t } = useLanguage();
  const [active, setActive] = useState("vai-tro");

  const SECTIONS = [
    { id: "vai-tro", label: t("cs.role") },
    { id: "quy-trinh", label: t("cs.process") },
    { id: "use-case", label: t("cs.useCaseDiagram") },
    { id: "use-case-tieu-bieu", label: t("cs.useCaseFeatured") },
    { id: "mockup", label: t("cs.mockup") },
    { id: "ket-qua", label: t("cs.outcomes") },
  ];

  const RESPONSIBILITIES = [
    {
      title: t("wms.r1.title"),
      desc: t("wms.r1.desc"),
    },
    {
      title: t("wms.r2.title"),
      desc: t("wms.r2.desc"),
    },
    {
      title: t("wms.r3.title"),
      desc: t("wms.r3.desc"),
    },
    {
      title: t("wms.r4.title"),
      desc: t("wms.r4.desc"),
    },
  ];

  const USE_CASES: UseCaseData[] = [
    {
      id: "UC-PUR-001",
      actor: t("wms.uc1.actor"),
      title: t("wms.uc1.title"),
      trigger: t("wms.uc1.trigger"),
      note: t("wms.uc1.note"),
      userStories: [
        t("wms.uc1.us1"),
        t("wms.uc1.us2"),
      ],
      conditions: {
        pre: [
          t("wms.uc1.pre1"),
          t("wms.uc1.pre2"),
          t("wms.uc1.pre3"),
        ],
        post: [
          t("wms.uc1.post1"),
          t("wms.uc1.post2"),
          t("wms.uc1.post3"),
          t("wms.uc1.post4"),
        ],
      },
      flow: [
        t("wms.uc1.flow1"),
        t("wms.uc1.flow2"),
        t("wms.uc1.flow3"),
        t("wms.uc1.flow4"),
        t("wms.uc1.flow5"),
        t("wms.uc1.flow6"),
        t("wms.uc1.flow7"),
      ],
      validation: [
        t("wms.uc1.v1"),
        t("wms.uc1.v2"),
        t("wms.uc1.v3"),
        t("wms.uc1.v4"),
        t("wms.uc1.v5"),
      ],
      abnormal: [
        { case: t("wms.uc1.ab1Case"), message: t("wms.uc1.ab1Msg") },
        { case: t("wms.uc1.ab2Case"), message: t("wms.uc1.ab2Msg") },
        { case: t("wms.uc1.ab3Case"), message: t("wms.uc1.ab3Msg") },
      ],
    },
    {
      id: "UC-PUR-002",
      actor: t("wms.uc2.actor"),
      title: t("wms.uc2.title"),
      trigger: t("wms.uc2.trigger"),
      note: t("wms.uc2.note"),
      userStories: [
        t("wms.uc2.us1"),
        t("wms.uc2.us2"),
        t("wms.uc2.us3"),
      ],
      conditions: {
        pre: [
          t("wms.uc2.pre1"),
          t("wms.uc2.pre2"),
        ],
        post: [
          t("wms.uc2.post1"),
          t("wms.uc2.post2"),
          t("wms.uc2.post3"),
          t("wms.uc2.post4"),
        ],
      },
      flow: [
        t("wms.uc2.flow1"),
        t("wms.uc2.flow2"),
        t("wms.uc2.flow3"),
        t("wms.uc2.flow4"),
        t("wms.uc2.flow5"),
        t("wms.uc2.flow6"),
        t("wms.uc2.flow7"),
        t("wms.uc2.flow8"),
      ],
      validation: [
        t("wms.uc2.v1"),
        t("wms.uc2.v2"),
        t("wms.uc2.v3"),
      ],
      abnormal: [
        { case: t("wms.uc2.ab1Case"), message: t("wms.uc2.ab1Msg") },
        { case: t("wms.uc2.ab2Case"), message: t("wms.uc2.ab2Msg") },
        { case: t("wms.uc2.ab3Case"), message: t("wms.uc2.ab3Msg") },
        { case: t("wms.uc2.ab4Case"), message: t("wms.uc2.ab4Msg") },
      ],
    },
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
              className="text-[11px] font-medium transition-all duration-300 leading-tight max-w-[120px] text-left"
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
              {t("wms.header.tag")}
            </span>
            <span className="text-xs text-[var(--ink-faint)]">{t("wms.header.period")}</span>
          </div>
          <h1 className="font-display text-3xl md:text-[2.75rem] leading-tight font-semibold tracking-tight mt-4 max-w-3xl">
            {t("wms.header.title")}
          </h1>
          <p className="text-[var(--ink-soft)] leading-relaxed max-w-2xl mt-5">
            {t("wms.header.desc")}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Java Web (Servlet)", "SQL Server", "Git", "NetBeans", "draw.io"].map((tech) => (
              <span key={tech} className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)] font-mono-tag">
                {tech}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* VAI TRÒ */}
      <div id="vai-tro" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
            {t("cs.role").toUpperCase()}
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

      {/* QUY TRÌNH NGHIỆP VỤ */}
      <div id="quy-trinh" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            {t("wms.swimlane.label")}
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            {t("wms.swimlane.p1Title")}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6 whitespace-pre-line">
            {t("wms.swimlane.p1Desc")}
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-Purchase Swimlane.png" alt="Purchase Swimlane" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">
            {t("wms.swimlane.p2Title")}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6 whitespace-pre-line">
            {t("wms.swimlane.p2Desc")}
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-Sale Swimlane.png" alt="Sale Swimlane" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">
            {t("wms.swimlane.p3Title")}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6 whitespace-pre-line">
            {t("wms.swimlane.p3Desc")}
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-Swimlane Transfer (1).png" alt="Transfer Swimlane" className="w-full h-full object-cover" />
          </div>
        </FadeIn>
      </div>

      {/* USE CASE DIAGRAM */}
      <div id="use-case" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            {t("wms.uc.label")}
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            {t("wms.uc.title1")}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            {t("wms.uc.desc1")}
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-[Use Case ] High Level Diagram.png" alt="High Level Diagram" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">
            {t("wms.uc.title2")}
          </h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-[Use Case] Purchase Management .png" alt="Purchase Use Case" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">
            {t("wms.uc.title3")}
          </h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-[Use Case]Sale Management.png" alt="Sale Use Case" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">
            {t("wms.uc.title4")}
          </h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-[Use Case] Transfer Management Module.png" alt="Transfer Use Case" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        {/* Nút xem full use case */}
        <FadeIn delay={0.25}>
          <div className="mt-8">
            <a
              href="https://app.diagrams.net/#G1R-_rj0YLGOPZNb_ow5f6N6JbIuMIFKZ6#%7B%22pageId%22%3A%22STmDtZ04ut2qX6HvrKGS%22%7D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
            >
              {t("wms.uc.viewAll")}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </FadeIn>
      </div>

      {/* USE CASE TIÊU BIỂU */}
      <div id="use-case-tieu-bieu" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            {t("wms.spec.label")}
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            {t("wms.spec.title")}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-8">
            {t("wms.spec.desc")}
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <UseCaseAccordion items={USE_CASES} />
        </FadeIn>
      </div>

      {/* MOCKUP */}
      <div id="mockup" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            {t("wms.mockup.label")}
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            {t("wms.mockup.title")}
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            {t("wms.mockup.desc")}
          </p>
          <a
            href="https://app.visily.ai/projects/268b5911-1e23-43b6-9e12-6c6c5f44fd6f/boards/2674241"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
          >
            {t("wms.mockup.btn")}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </FadeIn>
      </div>

      {/* KẾT QUẢ */}
      <div id="ket-qua" className="container-page pb-24 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            {t("wms.metrics.personalLabel")}
          </p>
          <h2 className="font-display text-2xl font-semibold mb-6">
            {t("wms.metrics.personalTitle")}
          </h2>
        </FadeIn>
        <Stagger className="grid sm:grid-cols-3 gap-5 mb-5">
          <FadeIn>
            <div className="lift h-full rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={6} duration={2} />
              </p>
              <p className="text-sm text-white/60 mt-1">{t("wms.metrics.m1")}</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={3} duration={2} />
              </p>
              <p className="text-sm text-white/60 mt-1">{t("wms.metrics.m2")}</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={40} duration={2} suffix="+" />
              </p>
              <p className="text-sm text-white/60 mt-1">{t("wms.metrics.m3")}</p>
            </div>
          </FadeIn>
        </Stagger>

        <FadeIn delay={0.1}>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2 mt-10">
            {t("wms.metrics.teamLabel")}
          </p>
          <h2 className="font-display text-2xl font-semibold mb-6">
            {t("wms.metrics.teamTitle")}
          </h2>
        </FadeIn>
        <Stagger className="grid sm:grid-cols-3 gap-5">
          <FadeIn>
            <div className="lift h-full rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">MVP</p>
              <p className="text-sm text-white/60 mt-1">{t("wms.metrics.m4")}</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={30} duration={2} suffix="%" />
              </p>
              <p className="text-sm text-white/60 mt-1">{t("wms.metrics.m5")}</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={70} duration={2} suffix="+" />
              </p>
              <p className="text-sm text-white/60 mt-1">{t("wms.metrics.m6")}</p>
            </div>
          </FadeIn>
        </Stagger>
      </div>
    </div>
  );
}