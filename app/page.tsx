import Link from "next/link";
import { FadeIn, Stagger, MagneticButton } from "@/components/Motion";
import FlowDiagram from "@/components/FlowDiagram";
import Counter from "@/components/Counter";

// STATS giữ nguyên data, chỉ thêm các field để Counter dùng
const STATS = [
  { end: 8.45, decimals: 2, suffix: "", label: "GPA hiện tại" },
  { end: 5, decimals: 0, suffix: "", label: "kỳ đạt SV Giỏi/Xuất sắc" },
  { end: 60, decimals: 0, suffix: "+", label: "màn hình mockup trực quan hóa" },
];

const PROJECTS = [
  {
    href: "/du-an/he-thong-kho",
    tag: "Team Leader & BA",
    period: "11/2025 – 04/2026",
    title: "Hệ thống Quản lý Kho & Tồn kho Điện tử",
    desc: "Dẫn dắt team 6 thành viên xây dựng hệ thống quản lý kho Java Web — từ vẽ Use Case, swimlane quy trình nhập/xuất kho, thiết kế ERD đến UAT với stakeholder.",
    stack: ["Java Web", "SQL Server", "draw.io", "Git"],
  },
  {
    href: "/du-an/ai-agent-pm",
    tag: "Intern BA · FPT Software",
    period: "01/2026 – 01-08/2026",
    title: "AI Agent hỗ trợ Project Manager",
    desc: "Elicit yêu cầu từ PM, chuyển Business Requirements thành User Story và Flow Chart cho dự án trợ lý AI nội bộ giúp PM quản lý nhiều dự án song song.",
    stack: ["User Story", "Automation", "Flowchart"],
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="container-page pt-16 md:pt-24 pb-10">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
            <FadeIn delay={0.1}>
              <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-4">
                Every wheel begins with a circle. Every achievement begins with the basics.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="font-display text-[2.5rem] leading-[1.1] md:text-6xl md:leading-[1.05] font-semibold tracking-tight text-[var(--ink)]">
                <span className="text-[var(--primary)]">BUSINESS ANALYST</span>{" "}
                <span className="text-[var(--secondary)]">- Hà Nội.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-6 text-[var(--ink-soft)] text-lg leading-relaxed max-w-lg">
                Mình là Huy — sinh viên Hệ thống Thông tin tại FPT University. Mình
                luôn tập trung vào việc cung cấp những giải pháp công nghệ khả thi,
                giúp giải quyết triệt để các điểm nghẽn (pain points) trong vận hành.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton>
                  <Link
                    href="/du-an"
                    className="btn-hover px-5 py-3 rounded-full bg-[var(--ink)] text-white text-sm font-semibold hover:bg-[var(--primary)] transition-colors"
                  >
                    Xem dự án đã thực hiện
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link
                    href="/lien-he"
                    className="btn-hover px-5 py-3 rounded-full border border-[var(--line-strong)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                  >
                    Liên hệ trao đổi
                  </Link>
                </MagneticButton>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.5}>
            <div className="img-hover rounded-2xl overflow-hidden border border-[var(--line)] aspect-[4/5]">
              <img
                src="/images/homepage3.jpg"
                // src="/images/WMS All Diagram-[Use Case ] High Level Diagram.png"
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
        </FadeIn>

        <Stagger className="grid md:grid-cols-2 gap-6">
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
                Đang tìm một Fresher BA có tư duy hệ thống?
              </h2>
              <p className="text-white/60 mt-2 max-w-md">
                Mình sẵn sàng trao đổi về vị trí Fresher/Junior Business Analyst
                trong lĩnh vực phần mềm.
              </p>
            </div>
            <MagneticButton>
              <Link
                href="/lien-he"
                className="shrink-0 px-6 py-3.5 rounded-full bg-white text-[var(--ink)] text-sm font-semibold hover:bg-[var(--accent)] transition-colors"
              >
                Liên hệ với mình
              </Link>
            </MagneticButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}