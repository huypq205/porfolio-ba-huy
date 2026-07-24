import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liên hệ — Phạm Quang Huy",
};

const CHANNELS = [
  {
    label: "Email",
    value: "huypq205@gmail.com",
    href: "mailto:huypq205@gmail.com?subject=Trao%20đổi%20cơ%20hội%20Fresher%20BA",
    cta: "Gửi email",
  },
  {
    label: "Điện thoại",
    value: "0947 711 898",
    href: "tel:0947711898",
    cta: "Gọi ngay",
  },
  {
    label: "Địa điểm",
    value: "Hà Nội, Việt Nam",
    href: null,
    cta: null,
  },
];

export default function ContactPage() {
  return (
    <div className="container-page py-16 md:py-24">
      <div className="grid md:grid-cols-[1fr_0.8fr] gap-14 items-start">
        <div>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-3">
            LIÊN HỆ
          </p>
          <h1 className="font-display text-3xl md:text-[2.75rem] leading-tight font-semibold tracking-tight">
            Cùng trao đổi về
            <br />
            cơ hội Fresher BA.
          </h1>
          <p className="text-[var(--ink-soft)] leading-relaxed max-w-md mt-6">
            Mình đang tìm kiếm vị trí Fresher/Junior Business Analyst trong lĩnh
            vực phần mềm. Nếu team bạn cần một người vừa hiểu nghiệp vụ, vừa nói
            được ngôn ngữ kỹ thuật — hãy nhắn cho mình.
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
