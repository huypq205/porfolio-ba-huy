import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn, Stagger } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Dự án — Phạm Quang Huy",
};

const PROJECTS = [
  {
    href: "/du-an/he-thong-kho",
    tag: "Team Leader & BA",
    period: "11/2025 – 04/2026",
    title: "Hệ thống Quản lý Kho & Tồn kho Điện tử",
    desc: "Dẫn dắt team 6 người xây dựng hệ thống quản lý kho Java Web — mapping quy trình Stock-in/Inventory Transfer, thiết kế ERD, và điều phối UAT với stakeholder trước khi bàn giao.",
    stack: ["Java Web (Servlet)", "SQL Server", "Git", "NetBeans", "draw.io"],
    artifacts: ["Use Case Diagram", "Swimlane", "ERD"],
  },
  {
    href: "/du-an/ai-agent-pm",
    tag: "Intern BA · FPT Software",
    period: "01/2026 – 08/2026",
    title: "AI Agent hỗ trợ Project Manager",
    desc: "Elicit yêu cầu từ các PM đang quản lý nhiều dự án song song, chuyển hóa thành User Story & Acceptance Criteria cho các tính năng AI Agent mới, đồng thời làm cầu nối theo dõi thay đổi logic với đội phát triển.",
    stack: ["User Story", "Acceptance Criteria", "Flowchart", "Functional Review"],
    artifacts: ["User Story", "Flowchart"],
  },
];

export default function ProjectsPage() {
  return (
    <div className="container-page py-16 md:py-20">
      <FadeIn>
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-3">
          DỰ ÁN
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
          Từ nhu cầu nghiệp vụ đến giải pháp bàn giao
        </h1>
        <p className="text-[var(--ink-soft)] max-w-xl leading-relaxed">
          Hai case study dưới đây trình bày chi tiết cách mình tiếp cận vấn đề,
          tài liệu đã tạo ra, và vai trò cụ thể trong từng dự án.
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
                  <span className="text-xs text-[var(--ink-faint)] font-mono-tag">TÀI LIỆU</span>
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