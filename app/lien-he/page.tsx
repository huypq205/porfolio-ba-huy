"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { t } = useLanguage();

  const CHANNELS = [
    {
      label: t("contact.email"),
      value: "huypq205@gmail.com",
      href: "mailto:huypq205@gmail.com?subject=Trao%20đổi%20cơ%20hội%20Fresher%20BA",
      cta: t("contact.send"),
    },
    {
      label: t("contact.phone"),
      value: "0947 711 898",
      href: "tel:0947711898",
      cta: t("contact.call"),
    },
    {
      label: t("contact.location"),
      value: t("contact.locationVal"),
      href: null,
      cta: null,
    },
  ];

  return (
    <div className="container-page py-16 md:py-24">
      <div className="grid md:grid-cols-[1fr_0.8fr] gap-14 items-start">
        <div>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-3">
            {t("contact.label")}
          </p>
          <h1 className="font-display text-3xl md:text-[2.75rem] leading-tight font-semibold tracking-tight">
            {t("contact.title1")}
            <br />
            {t("contact.title2")}
          </h1>
          <p className="text-[var(--ink-soft)] leading-relaxed max-w-md mt-6">
            {t("contact.desc")}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] divide-y divide-[var(--line)]">
          {CHANNELS.map((c) => (
            <div key={c.label} className="p-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono-tag text-[10px] tracking-widest text-[var(--ink-faint)]">
                  {c.label.toUpperCase()}
                </p>
                <p className="text-[var(--ink)] font-medium mt-1">{c.value}</p>
              </div>
              {c.href && (
                <a
                  href={c.href}
                  className="shrink-0 px-4 py-2 rounded-full bg-[var(--surface-2)] text-xs font-semibold text-[var(--ink)] hover:bg-[var(--primary)] hover:text-white transition-colors"
                >
                  {c.cta}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
