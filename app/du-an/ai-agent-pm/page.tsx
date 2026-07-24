import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Agent hỗ trợ Project Manager — Phạm Quang Huy",
};

const RESPONSIBILITIES = [
  {
    title: "Phân tích yêu cầu",
    desc: "Làm việc trực tiếp với các PM (stakeholder) để elicit, phân tích và làm rõ yêu cầu nghiệp vụ cho từng tính năng mới của AI Agent.",
  },
  {
    title: "Tài liệu hóa",
    desc: "Chuyển hóa nhu cầu nghiệp vụ thô thành đặc tả hệ thống có cấu trúc: User Story, Acceptance Criteria, và Flowchart.",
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
  role: "Là một Project Manager",
  goal: "muốn AI Agent tự động tổng hợp trạng thái của tất cả dự án tôi đang quản lý",
  reason: "để tôi không phải kiểm tra thủ công từng dự án riêng lẻ mỗi sáng",
  criteria: [
    "AI Agent hiển thị danh sách dự án kèm % tiến độ và các mốc sắp đến hạn",
    "Dự án có rủi ro trễ deadline được đánh dấu nổi bật",
    "PM có thể yêu cầu AI Agent giải thích lý do một dự án bị đánh dấu rủi ro",
  ],
};

export default function AiAgentCaseStudy() {
  return (
    <div>
      <div className="container-page py-16 md:py-20">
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
          {["User Story", "Acceptance Criteria", "Flowchart", "Functional Review"].map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)] font-mono-tag"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Responsibilities */}
      <div className="container-page pb-16">
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
          VAI TRÒ &amp; TRÁCH NHIỆM
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          {RESPONSIBILITIES.map((r, i) => (
            <div key={r.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <span className="font-mono-tag text-xs text-[var(--ink-faint)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-semibold mt-2 mb-2">{r.title}</h3>
              <p className="text-sm text-[var(--ink-soft)] leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* User story example */}
      <div className="container-page pb-16">
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
          MẪU TÀI LIỆU
        </p>
        <h2 className="font-display text-2xl font-semibold mb-2">
          Ví dụ minh họa: User Story &amp; Acceptance Criteria
        </h2>
        <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
          Định dạng mẫu mình dùng để chuyển yêu cầu của PM thành đặc tả mà đội
          phát triển có thể triển khai trực tiếp (nội dung minh họa, không phải
          dữ liệu nội bộ thực tế của FPT Software).
        </p>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
          <div className="p-6 md:p-8 border-b border-[var(--line)]">
            <span className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)]">
              USER STORY
            </span>
            <p className="mt-3 text-[var(--ink)] leading-relaxed">
              <span className="font-semibold">{STORY_EXAMPLE.role}</span>, tôi{" "}
              {STORY_EXAMPLE.goal}, {STORY_EXAMPLE.reason}.
            </p>
          </div>
          <div className="p-6 md:p-8">
            <span className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)]">
              ACCEPTANCE CRITERIA
            </span>
            <ul className="mt-3 space-y-2.5">
              {STORY_EXAMPLE.criteria.map((c, i) => (
                <li key={i} className="flex gap-3 text-sm text-[var(--ink-soft)]">
                  <span className="font-mono-tag text-[var(--accent)] shrink-0">
                    ✓
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Outcome */}
      <div className="container-page pb-24">
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
          ĐIỀU MÌNH HỌC ĐƯỢC
        </p>
        <div className="rounded-2xl bg-[var(--ink)] p-8 md:p-10">
          <p className="text-white/80 leading-relaxed max-w-2xl">
            Làm việc trực tiếp với các PM giàu kinh nghiệm dạy mình rằng phần khó
            nhất của elicitation không phải là ghi lại yêu cầu, mà là phát hiện
            những giả định chưa nói ra. Mình học cách đặt câu hỏi &ldquo;tại sao&rdquo; trước
            khi hỏi &ldquo;cái gì&rdquo;, và luôn xác nhận lại hiểu biết bằng flowchart hoặc
            acceptance criteria cụ thể trước khi đội dev bắt đầu code.
          </p>
        </div>
      </div>
    </div>
  );
}
