import Link from "next/link";
import FlowDiagram from "@/components/FlowDiagram";

const STATS = [
  { value: "8.45", label: "GPA hiện tại" },
  { value: "5", label: "kỳ đạt SV Giỏi/Xuất sắc" },
  { value: "6", label: "thành viên team đã dẫn dắt" },
  { value: "4", label: "chứng chỉ chuyên môn" },
];

const PROJECTS = [
  {
    href: "/du-an/he-thong-kho",
    tag: "Team Leader & BA",
    period: "11/2025 – 04/2026",
    title: "Hệ thống Quản lý Kho & Tồn kho Điện tử",
    desc: "Dẫn dắt team 6 người xây dựng hệ thống quản lý kho Java Web — từ vẽ Use Case, swimlane quy trình nhập/xuất kho, thiết kế ERD đến UAT với stakeholder.",
    stack: ["Java Web", "SQL Server", "draw.io", "Git"],
  },
  {
    href: "/du-an/ai-agent-pm",
    tag: "Intern BA · FPT Software",
    period: "01/2026 – 08/2026",
    title: "AI Agent hỗ trợ Project Manager",
    desc: "Elicit yêu cầu từ các PM, chuyển hóa nhu cầu nghiệp vụ thành User Story và Acceptance Criteria cho một trợ lý AI nội bộ giúp PM quản lý nhiều dự án song song.",
    stack: ["User Story", "Acceptance Criteria", "Flowchart"],
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="container-page pt-16 md:pt-24 pb-10">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
            <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-4">
              FRESHER BUSINESS ANALYST · HÀ NỘI
            </p>
            <h1 className="font-display text-[2.5rem] leading-[1.1] md:text-6xl md:leading-[1.05] font-semibold tracking-tight text-[var(--ink)]">
              Biến nhu cầu kinh doanh
              <br />
              thành <span className="text-[var(--primary)]">sơ đồ</span>
              {" "}
              <span className="text-[var(--secondary)]">có cấu trúc</span>.
            </h1>
            <p className="mt-6 text-[var(--ink-soft)] text-lg leading-relaxed max-w-lg">
              Mình là Huy — sinh viên Hệ thống Thông tin tại FPT University, hiện
              đang là Intern BA tại FPT Software. Mình giỏi làm cầu nối giữa
              stakeholder và đội phát triển: elicit yêu cầu, viết SRS/User Story,
              vẽ Use Case và ERD, đảm bảo giải pháp đúng với bài toán nghiệp vụ.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/du-an"
                className="px-5 py-3 rounded-full bg-[var(--ink)] text-white text-sm font-semibold hover:bg-[var(--primary)] transition-colors"
              >
                Xem dự án đã thực hiện
              </Link>
              <Link
                href="/lien-he"
                className="px-5 py-3 rounded-full border border-[var(--line-strong)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
              >
                Liên hệ trao đổi
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 md:p-6">
            <p className="font-mono-tag text-[10px] tracking-widest text-[var(--ink-faint)] mb-3">
              QUY TRÌNH LÀM VIỆC CỦA MÌNH
            </p>
            <FlowDiagram />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-page py-14 border-t border-[var(--line)]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl md:text-4xl font-semibold text-[var(--ink)]">
                {stat.value}
              </p>
              <p className="text-sm text-[var(--ink-soft)] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="container-page py-14 border-t border-[var(--line)]">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
              DỰ ÁN NỔI BẬT
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold">
              Từ đặc tả đến giải pháp
            </h2>
          </div>
          <Link
            href="/du-an"
            className="hidden md:block text-sm font-semibold text-[var(--ink-soft)] hover:text-[var(--primary)]"
          >
            Xem tất cả →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-7 hover:border-[var(--primary)] transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)]">
                  {p.tag.toUpperCase()}
                </span>
                <span className="text-xs text-[var(--ink-faint)]">{p.period}</span>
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
                    className="px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[11px] font-medium text-[var(--ink-soft)] font-mono-tag"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="container-page py-16 border-t border-[var(--line)]">
        <div className="rounded-2xl bg-[var(--ink)] px-8 py-12 md:px-14 md:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-white">
              Đang tìm một Fresher BA có tư duy hệ thống?
            </h2>
            <p className="text-white/60 mt-2 max-w-md">
              Mình sẵn sàng trao đổi về vị trí Fresher/Junior Business Analyst
              trong lĩnh vực phần mềm.
            </p>
          </div>
          <Link
            href="/lien-he"
            className="shrink-0 px-6 py-3.5 rounded-full bg-white text-[var(--ink)] text-sm font-semibold hover:bg-[var(--accent)] transition-colors"
          >
            Liên hệ với mình
          </Link>
        </div>
      </section>
    </div>
  );
}
