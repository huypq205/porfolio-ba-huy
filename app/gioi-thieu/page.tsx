import type { Metadata } from "next";
import { FadeIn, Stagger } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Giới thiệu — Phạm Quang Huy",
};

const CERTS = [
  { name: "CertNexus Certified Ethical Emerging Technologist Specialization", date: "01/2026" },
  { name: "Architecting Solutions on AWS", date: "09/2025" },
  { name: "Software Development Lifecycle Specialization", date: "09/2025" },
  { name: "Information Systems Specialization", date: "05/2025" },
];

const AWARDS = [
  { name: "Học bổng Sinh viên Thành tích Xuất sắc, FPT University", date: "2023 – nay" },
  { name: "Giải thưởng Sinh viên Xuất sắc", date: "SU2025" },
  { name: "Giải thưởng Sinh viên Giỏi", date: "Học kỳ FA2024" },
  { name: "Giải thưởng Sinh viên Giỏi", date: "Học kỳ SP2025" },
  { name: "Giải thưởng Sinh viên Giỏi", date: "Học kỳ FA2025" },
  { name: "Giải thưởng Sinh viên Giỏi", date: "Học kỳ SP2026" },
];

export default function AboutPage() {
  return (
    <div className="container-page py-16 md:py-20">
      <div className="grid md:grid-cols-[280px_1fr] gap-12">

        {/* Portrait + quick facts */}
        <FadeIn>
          <div>
            <div className="img-hover aspect-[4/5] rounded-2xl bg-[var(--surface-2)] border border-[var(--line)] flex items-center justify-center overflow-hidden">
              {/* Thay ảnh chân dung thật vào /public/images/portrait.jpg rồi đổi thẻ này thành <img> */}
              <svg width="90" height="90" viewBox="0 0 90 90" aria-hidden="true">
                <circle cx="45" cy="34" r="18" fill="none" stroke="var(--ink-faint)" strokeWidth="2" />
                <path
                  d="M12 82 C 12 60, 24 50, 45 50 C 66 50, 78 60, 78 82"
                  fill="none"
                  stroke="var(--ink-faint)"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="mt-6 space-y-3 font-mono-tag text-sm">
              <div className="flex justify-between border-b border-[var(--line)] pb-2">
                <span className="text-[var(--ink-faint)]">Vị trí</span>
                <span className="text-[var(--ink)] font-medium">Fresher BA</span>
              </div>
              <div className="flex justify-between border-b border-[var(--line)] pb-2">
                <span className="text-[var(--ink-faint)]">Nơi ở</span>
                <span className="text-[var(--ink)] font-medium">Hà Nội</span>
              </div>
              <div className="flex justify-between border-b border-[var(--line)] pb-2">
                <span className="text-[var(--ink-faint)]">Điện thoại</span>
                <span className="text-[var(--ink)] font-medium">0947 711 898</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-faint)]">Email</span>
                <span className="text-[var(--ink)] font-medium">huypq205@gmail.com</span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Content */}
        <div>
          <FadeIn delay={0.1}>
            <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-3">
              GIỚI THIỆU
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-6">
              Sinh viên chuyên ngành Hệ thống Thông tin,
              <br />
              định hướng trở thành một Business Analyst.
            </h1>
            <div className="space-y-4 text-[var(--ink-soft)] leading-relaxed max-w-2xl">
              <p>
                Xin chào!! Mình là Phạm Quang Huy - sinh viên chuyển ngành Hệ thống Thông tin tại
                FPT University Hà Nội, với nền tảng kỹ thuật vững chắc và có tư duy phân tích tốt.
                Mình đặt mục tiêu trở thành một Fresher Business Analyst chuyên nghiệp — người có
                thể đứng giữa bài toán kinh doanh và đội ngũ kỹ thuật.
              </p>
              <p>
                Thế mạnh của mình nằm ở việc xây dựng tài liệu hệ thống rõ ràng —
                BRD, SRS, User Story, Use Case, Flowchart — và thiết kế cơ sở dữ liệu với
                SQL Server. Mục tiêu dài hạn là làm chủ business process modeling,
                tối đa hoá giá trị sản phẩm, và tiến tới vai trò Product Owner hoặc
                Senior BA trong tương lai.
              </p>
            </div>
          </FadeIn>

          {/* Education */}
          <FadeIn delay={0.15}>
            <div className="mt-12">
              <p className="font-mono-tag text-xs tracking-widest text-[var(--secondary)] mb-4">
                HỌC VẤN
              </p>
              <div className="lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="font-display font-semibold text-lg">
                      FPT University Hà Nội
                    </h3>
                    <p className="text-sm text-[var(--ink-soft)] mt-1">
                      Ngành Hệ thống Thông tin
                    </p>
                  </div>
                  <span className="font-mono-tag text-xs text-[var(--ink-faint)] mt-1">
                    2023 – nay
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[var(--surface-2)] text-xs font-semibold text-[var(--primary)]">
                    GPA 8.45
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)]">
                    SV Giỏi/Xuất sắc 5 kỳ liên tiếp
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Certifications */}
          <FadeIn delay={0.2}>
            <div className="mt-10">
              <p className="font-mono-tag text-xs tracking-widest text-[var(--secondary)] mb-4">
                CHỨNG CHỈ
              </p>
              <ul className="space-y-0 rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
                {CERTS.map((c, i) => (
                  <li
                    key={c.name}
                    className={`flex items-center justify-between gap-4 px-6 py-4 transition-colors duration-200 hover:bg-[var(--surface-2)] ${i !== CERTS.length - 1 ? "border-b border-[var(--line)]" : ""
                      }`}
                  >
                    <span className="text-sm font-medium text-[var(--ink)]">{c.name}</span>
                    <span className="font-mono-tag text-xs text-[var(--ink-faint)] shrink-0">
                      {c.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Awards */}
          <FadeIn delay={0.25}>
            <div className="mt-10">
              <p className="font-mono-tag text-xs tracking-widest text-[var(--secondary)] mb-4">
                KHEN THƯỞNG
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