"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FadeIn, Stagger } from "@/components/Motion";
import Counter from "@/components/Counter";

const SECTIONS = [
  { id: "vai-tro", label: "Vai trò & Trách nhiệm" },
  { id: "mau-tai-lieu", label: "Mẫu tài liệu" },
  { id: "ket-qua", label: "Kết quả" },
  { id: "hoc-duoc", label: "Điều mình học được" },
];

const RESPONSIBILITIES = [
  {
    title: "Phân tích yêu cầu",
    desc: "Làm việc trực tiếp với các PM (stakeholder) để elicit, phân tích và làm rõ yêu cầu nghiệp vụ cho từng tính năng mới của AI Agent.",
  },
  {
    title: "Tài liệu hóa",
    desc: "Biến nhu cầu nghiệp vụ thô thành đặc tả hệ thống có cấu trúc: User Story, Flowchart và SRS.",
  },
  {
    title: "Kiểm định giải pháp",
    desc: "Hỗ trợ phân tích luồng hệ thống, xác minh tính toàn vẹn dữ liệu, và thực hiện functional review để đảm bảo tính năng AI khớp với kỳ vọng người dùng.",
  },
  {
    title: "Quản lý thay đổi",
    desc: "Đóng vai trò cầu nối giữa PM và developer; theo dõi các điều chỉnh logic hệ thống và hỗ trợ xử lý các lỗ hổng chức năng.",
  },
];

const STORY_EXAMPLE = {
  role: "As a Project Manager",
  goal: "AI Agent tự động tổng hợp trạng thái của tất cả dự án tôi đang quản lý",
  reason: "tôi không phải kiểm tra thủ công từng dự án riêng lẻ mỗi sáng",
};

const OUTCOMES = [
  { end: 3, suffix: "", decimals: 0, label: "quy trình được tự động hóa" },
  { end: 4, suffix: "x", decimals: 0, label: "giảm thời gian làm việc cho các PM" },
  { end: 30, suffix: "+", decimals: 0, label: "test case tham gia kiểm thử" },
];

function SidebarNav() {
  const [active, setActive] = useState("vai-tro");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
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
                <div className="w-px h-7 transition-colors duration-500"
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
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  style={{ background: "var(--primary)" }} />
              )}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}

export default function AiAgentCaseStudy() {
  return (
    <div>
      <SidebarNav />

      {/* HEADER */}
      <div className="container-page py-16 md:py-20">
        <FadeIn>
          <Link href="/du-an" className="text-sm font-medium text-[var(--ink-faint)] hover:text-[var(--primary)]">
            ← Tất cả dự án
          </Link>
          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <span className="font-mono-tag text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--secondary)]">
              INTERN BA · FPT SOFTWARE
            </span>
            <span className="text-xs text-[var(--ink-faint)]">01/2026 – 08/2026</span>
          </div>
          <h1 className="font-display text-3xl md:text-[2.75rem] leading-tight font-semibold tracking-tight mt-4 max-w-3xl">
            AI Agent hỗ trợ Project Manager
          </h1>
          <p className="text-[var(--ink-soft)] leading-relaxed max-w-2xl mt-5">
            Một sản phẩm nội bộ của FPT Software, giúp các PM tối ưu hiệu suất khi
            quản lý nhiều dự án cùng lúc — thông qua một trợ lý AI theo dõi tiến độ,
            rủi ro và công việc cần ưu tiên.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["User Story", "SRS", "Flowchart", "Functional Review"].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)] font-mono-tag">
                {t}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* VAI TRÒ */}
      <div id="vai-tro" className="container-page pb-16 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
            VAI TRÒ &amp; TRÁCH NHIỆM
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
            MẪU TÀI LIỆU
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            Ví dụ minh họa: User Story
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            Định dạng mẫu mình dùng để chuyển yêu cầu của PM thành đặc tả mà đội
            phát triển có thể triển khai trực tiếp (nội dung minh họa, không phải
            dữ liệu nội bộ thực tế của FPT Software).
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
            <div className="p-6 md:p-8">
              <span className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)]">
                USER STORY
              </span>
              <p className="mt-3 text-[var(--ink)] leading-relaxed">
                <span className="font-semibold">{STORY_EXAMPLE.role}</span>,{" "}
                <span className="font-semibold">I want</span>{" "}
                {STORY_EXAMPLE.goal}{" "}
                <span className="font-semibold">so that</span>{" "}
                {STORY_EXAMPLE.reason}.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* KẾT QUẢ */}
      <div id="ket-qua" className="container-page pb-16 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
            KẾT QUẢ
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
            ĐIỀU MÌNH HỌC ĐƯỢC
          </p>
          <div className="rounded-2xl bg-[var(--ink)] p-8 md:p-10">
            <p className="text-white/80 leading-relaxed max-w-2xl">
              Làm việc trực tiếp với các PM giàu kinh nghiệm dạy mình một điều rằng phần khó
              nhất của elicitation không phải là ghi lại yêu cầu, mà là phát hiện
              những giả định chưa nói ra. Mình học cách đặt câu hỏi &ldquo;tại sao&rdquo; trước
              khi hỏi &ldquo;cái gì&rdquo;, và luôn xác nhận lại ý hiểu bằng flowchart
              cụ thể trước khi đội dev bắt đầu code.
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
} 