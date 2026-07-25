import type { Metadata } from "next";
import { FadeIn, Stagger } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Kỹ năng — Phạm Quang Huy",
};

type Skill = { name: string; level: number };

const GROUPS: { title: string; note: string; skills: Skill[] }[] = [
  {
    title: "Phương pháp luận BA",
    note: "Requirement Elicitation · Gap Analysis · BPMN · Agile & Waterfall",
    skills: [
      { name: "Requirement Elicitation", level: 4 },
      { name: "Business Process Modeling (BPMN)", level: 4 },
      { name: "User Story & Acceptance Criteria", level: 4 },
      { name: "Gap Analysis", level: 3 },
      { name: "Agile/Scrum & Waterfall", level: 3 },
    ],
  },
  {
    title: "Tài liệu & Sơ đồ",
    note: "Soạn thảo đặc tả hệ thống và các loại sơ đồ nghiệp vụ",
    skills: [
      { name: "Flowchart", level: 5 },
      { name: "Use Case Diagram", level: 4 },
      { name: "Entity-Relationship Diagram (ERD)", level: 5 },
      { name: "Software Requirement Specification (SRS)", level: 4 },
    ],
  },
  {
    title: "Kỹ thuật",
    note: "Nền tảng kỹ thuật để đối thoại hiệu quả với đội phát triển",
    skills: [
      { name: "SQL Server (kiểm tra dữ liệu backend)", level: 4 },
      { name: "OOP với Java", level: 4 },
    ],
  },
  {
    title: "Quy trình & Công cụ",
    note: "SDLC, quản lý công việc và cộng tác nhóm",
    skills: [
      { name: "SDLC", level: 4 },
      { name: "draw.io & Figma", level: 4 },
      { name: "Git & GitLab", level: 3 },
      { name: "Microsoft Planner/Jira & Teams", level: 3 },
    ],
  },
];

function SkillMeter({ level }: { level: number }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="h-2.5 w-4 rounded-[3px] transition-all duration-300"
          style={{
            background: i < level ? "var(--primary)" : "var(--surface-2)",
            border: `1px solid ${i < level ? "var(--primary)" : "var(--line-strong)"}`,
          }}
        />
      ))}
    </div>
  );
}

export default function SkillsPage() {
  return (
    <div className="container-page py-16 md:py-20">
      <FadeIn>
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-3">
          KỸ NĂNG
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mb-3">
          Bộ công cụ mình dùng để phân tích nghiệp vụ
        </h1>
        <p className="text-[var(--ink-soft)] max-w-xl leading-relaxed">
          Mức độ dưới đây phản ánh tự đánh giá dựa trên kinh nghiệm thực tế từ dự án
          và kỳ thực tập tại FPT Software — không phải điểm chứng chỉ chính thức.
        </p>
      </FadeIn>

      <Stagger className="mt-12 grid md:grid-cols-2 gap-6">
        {GROUPS.map((group) => (
          <FadeIn key={group.title}>
            <div className="lift h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-7">
              <h2 className="font-display font-semibold text-lg">{group.title}</h2>
              <p className="text-sm text-[var(--ink-faint)] mt-1 mb-6">{group.note}</p>
              <ul className="space-y-4">
                {group.skills.map((s) => (
                  <li key={s.name} className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-[var(--ink)]">{s.name}</span>
                    <SkillMeter level={s.level} />
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </Stagger>
    </div>
  );
}