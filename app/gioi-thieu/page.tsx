"use client";

import { ArrowUpRight } from "lucide-react";
import { FadeIn, Stagger } from "@/components/Motion";
import { useLanguage } from "@/components/LanguageProvider";

const CERTS = [
  {
    name: "IBM - Introduction to Business Analysis",
    date: "09/2026",
    url: "https://www.coursera.org/account/accomplishments/verify/G50NGYWDUBF6",
  },
  {
    name: "CertNexus Certified Ethical Emerging Technologist Specialization",
    date: "01/2026",
    url: "https://www.coursera.org/account/accomplishments/specialization/ZKSB51SISJS2",
  },
  {
    name: "Architecting Solutions on AWS",
    date: "09/2025",
    url: "https://www.coursera.org/account/accomplishments/verify/62X7V25JHXWY",
  },
  {
    name: "Software Development Lifecycle Specialization",
    date: "09/2025",
    url: "https://www.coursera.org/account/accomplishments/specialization/DTOGPPADMLND",
  },
  {
    name: "Information Systems Specialization",
    date: "05/2025",
    url: "https://www.coursera.org/account/accomplishments/specialization/L85SXR8KY9OI",
  },
];

export default function AboutPage() {
  const { t } = useLanguage();

  const AWARDS = [
    { name: t("about.awards.scholarship"), date: t("about.awards.period_now") },
    { name: t("about.awards.excellent"), date: "SU2025" },
    { name: t("about.awards.good"), date: t("about.awards.sem_fa24") },
    { name: t("about.awards.good"), date: t("about.awards.sem_sp25") },
    { name: t("about.awards.good"), date: t("about.awards.sem_fa25") },
    { name: t("about.awards.good"), date: t("about.awards.sem_sp26") },
  ];

  return (
    <div className="container-page py-16 md:py-20">
      <div className="grid md:grid-cols-[280px_1fr] gap-12">
        {/* Portrait + quick facts */}
        <FadeIn>
          <div>
            <div className="img-hover aspect-[4/5] rounded-2xl bg-[var(--surface-2)] border border-[var(--line)] flex items-center justify-center overflow-hidden">
              <img
                src="/images/chan_dung_4x6.jpg"
                alt="Phạm Quang Huy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-6 space-y-3 font-mono-tag text-sm">
              <div className="flex justify-between border-b border-[var(--line)] pb-2">
                <span className="text-[var(--ink-faint)]">{t("about.fact.position")}</span>
                <span className="text-[var(--ink)] font-medium">{t("about.fact.positionVal")}</span>
              </div>
              <div className="flex justify-between border-b border-[var(--line)] pb-2">
                <span className="text-[var(--ink-faint)]">{t("about.fact.location")}</span>
                <span className="text-[var(--ink)] font-medium">{t("about.fact.locationVal")}</span>
              </div>
              <div className="flex justify-between border-b border-[var(--line)] pb-2">
                <span className="text-[var(--ink-faint)]">{t("about.fact.phone")}</span>
                <span className="text-[var(--ink)] font-medium">0947 711 898</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-faint)]">{t("about.fact.email")}</span>
                <span className="text-[var(--ink)] font-medium">huypq205@gmail.com</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Content */}
        <div>
          <FadeIn delay={0.1}>
            <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-3">
              {t("about.label")}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              {t("about.title1")}
              <br />
              {t("about.title2")}
            </h1>
            <div className="space-y-4 text-[var(--ink-soft)] leading-relaxed max-w-2xl">
              <p>
                {t("about.p1")}
              </p>
              <p>
                {t("about.p2")}
              </p>
            </div>
          </FadeIn>

          {/* Education */}
          <FadeIn delay={0.15}>
            <div className="mt-12">
              <p className="font-mono-tag text-xs tracking-widest text-[var(--secondary)] mb-4">
                {t("about.edu.label")}
              </p>
              <div className="lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="font-display font-semibold text-lg">
                      {t("about.edu.school")}
                    </h3>
                    <p className="text-sm text-[var(--ink-soft)] mt-1">
                      {t("about.edu.major")}
                    </p>
                  </div>
                  <span className="font-mono-tag text-xs text-[var(--ink-faint)] mt-1">
                    {t("about.edu.period")}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[var(--surface-2)] text-xs font-semibold text-[var(--primary)]">
                    {t("about.edu.gpa")}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)]">
                    {t("about.edu.award")}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Certifications */}
          <FadeIn delay={0.2}>
            <div className="mt-10">
              <p className="font-mono-tag text-xs tracking-widest text-[var(--secondary)] mb-4">
                {t("about.certs.label")}
              </p>
              <ul className="space-y-0 rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
                {CERTS.map((c, i) => (
                  <li
                    key={c.name}
                    className={i !== CERTS.length - 1 ? "border-b border-[var(--line)]" : ""}
                  >
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors duration-200 hover:bg-[var(--surface-2)]"
                    >
                      <span className="text-sm font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--primary)]">
                        {c.name}
                      </span>
                      <span className="flex items-center gap-2 font-mono-tag text-xs text-[var(--ink-faint)] shrink-0">
                        <span>{c.date}</span>
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--primary)]"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Awards */}
          <FadeIn delay={0.25}>
            <div className="mt-10">
              <p className="font-mono-tag text-xs tracking-widest text-[var(--secondary)] mb-4">
                {t("about.awards.label")}
              </p>
              <Stagger className="grid sm:grid-cols-2 gap-3">
                {AWARDS.map((a) => (
                  <FadeIn key={a.name + a.date}>
                    <div className="lift rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5">
                      <p className="text-sm font-medium text-[var(--ink)]">{a.name}</p>
                      <p className="font-mono-tag text-xs text-[var(--ink-faint)] mt-1">{a.date}</p>
                    </div>
                  </FadeIn>
                ))}
              </Stagger>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}