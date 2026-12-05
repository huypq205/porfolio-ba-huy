"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-32 bg-[#141414] border-t border-white/10 text-white">
      <div className="container-page py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-full bg-[var(--primary)] flex items-center justify-center font-bold text-lg text-[#141414]">
                H
              </div>
              <div>
                <h3 className="text-xl font-semibold">Phạm Quang Huy</h3>
                <p className="text-sm text-white/40">{t("footer.role")}</p>
              </div>
            </div>
            <p className="max-w-sm leading-8 text-white/60">
              {t("footer.desc")}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="uppercase tracking-[0.25em] text-xs text-white/30 mb-6 font-mono-tag">
              {t("footer.nav")}
            </h4>
            <div className="space-y-4">
              <Link href="/gioi-thieu" className="block text-white/60 transition hover:text-[var(--primary)]">
                {t("nav.about")}
              </Link>
              <Link href="/du-an" className="block text-white/60 transition hover:text-[var(--primary)]">
                {t("nav.projects")}
              </Link>
              <Link href="/ky-nang" className="block text-white/60 transition hover:text-[var(--primary)]">
                {t("nav.skills")}
              </Link>
              <Link href="/lien-he" className="block text-white/60 transition hover:text-[var(--primary)]">
                {t("nav.contact")}
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="uppercase tracking-[0.25em] text-xs text-white/30 mb-6 font-mono-tag">
              {t("footer.contact")}
            </h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail size={20} className="text-[var(--primary)] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase text-white/30 mb-1 font-mono-tag">Email</p>
                  <a href="mailto:huypq205@gmail.com" className="text-white/70 hover:text-[var(--primary)] transition">
                    huypq205@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={20} className="text-[var(--primary)] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase text-white/30 mb-1 font-mono-tag">{t("contact.phone")}</p>
                  <a href="tel:0947711898" className="text-white/70 hover:text-[var(--primary)] transition">
                    0947 711 898
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-[var(--primary)] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase text-white/30 mb-1 font-mono-tag">{t("contact.location")}</p>
                  <p className="text-white/70">{t("footer.location")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}