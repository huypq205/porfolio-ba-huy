"use client";

import Link from "next/link";
import { FadeIn, Stagger } from "@/components/Motion";
import Counter from "@/components/Counter";
import CaseStudyNav from "@/components/CaseStudyNav";
import { useLanguage } from "@/components/LanguageProvider";

type L = { vi: string; en: string };

const C = {
  tag: { vi: "Business Analyst · Cá nhân", en: "Business Analyst · Solo" },
  period: "10/2026 – 11/2026",
  title: {
    vi: "Nền tảng Giải cứu Thực phẩm Cận Date – Túi mù (Food Rescue Marketplace)",
    en: "Near-Expiry Food Rescue Platform – Blind Box (Food Rescue Marketplace)",
  },
  desc: {
    vi: "Bài tập phân tích nghiệp vụ cho sàn kết nối cửa hàng F&B, tiệm bánh, siêu thị với người mua để bán túi mù và thực phẩm cận date trong khung giờ vàng 18h00 – 21h00. Phạm vi không phải một hệ thống hoàn chỉnh mà là 3 bài toán lõi.",
    en: "A business analysis assignment for a marketplace connecting F&B chains, bakeries and supermarkets with buyers to sell blind boxes and near-expiry food in the 18:00 – 21:00 golden-hour window. The scope is not a full system but 3 core problems.",
  },
  stack: ["SRS", "Use Case", "Sequence", "Swimlane", "ERD", "Wireframe", "State Machine"],
  nav: {
    brief: { vi: "Đề bài", en: "The Brief" },
    role: { vi: "Vai trò & Phạm vi", en: "Role & Scope" },
    problems: { vi: "3 bài toán lõi", en: "3 Core Problems" },
    process: { vi: "Sơ đồ quy trình", en: "Process Diagrams" },
    model: { vi: "Use Case & ERD", en: "Use Case & ERD" },
    wireframe: { vi: "Wireframe", en: "Wireframe" },
    srs: { vi: "Tài liệu & Liên kết", en: "Documents & Links" },
    outcomes: { vi: "Kết quả", en: "Outcomes" },
  },
  roleLabel: { vi: "VAI TRÒ & PHẠM VI", en: "ROLE & SCOPE" },
  roles: [
    {
      title: { vi: "Phân tích nghiệp vụ", en: "Business analysis" },
      desc: {
        vi: "Làm một mình từ đề bài đến tài liệu: xác định actor, phạm vi In/Out-of-scope và 8 Business Rule (khung giờ, khóa kho, hủy đơn, khiếu nại, giải ngân T+3).",
        en: "Worked solo from brief to documentation: defined actors, In/Out-of-scope and 8 Business Rules (time windows, inventory lock, cancellation, complaints, T+3 payout).",
      },
    },
    {
      title: { vi: "Đặc tả SRS", en: "SRS specification" },
      desc: {
        vi: "Viết SRS gồm 13 Use Case, State Machine cho Inventory Slot và Order, Edge Case, Acceptance Criteria dạng Given-When-Then, Input Rules, Permission Matrix và Error Catalogue.",
        en: "Wrote an SRS with 13 Use Cases, State Machines for Inventory Slot and Order, Edge Cases, Given-When-Then Acceptance Criteria, Input Rules, Permission Matrix and Error Catalogue.",
      },
    },
    {
      title: { vi: "Mô hình hóa quy trình", en: "Process modeling" },
      desc: {
        vi: "Vẽ Use Case Diagram, Sequence (khóa kho 5 phút & Late Webhook), 2 Swimlane (nhận hàng tại quầy; khiếu nại & đối soát) và ERD.",
        en: "Drew the Use Case Diagram, Sequence (5-minute lock & Late Webhook), 2 Swimlanes (counter pickup; complaint & settlement) and ERD.",
      },
    },
    {
      title: { vi: "Wireframe & Screen Flow", en: "Wireframe & Screen Flow" },
      desc: {
        vi: "Thiết kế 5 màn hình M1–M5 cho Buyer và Cashier, gắn UI Annotation truy vết về Business Rule và Edge Case.",
        en: "Designed 5 screens M1–M5 for Buyer and Cashier, with UI Annotations traced back to Business Rules and Edge Cases.",
      },
    },
  ],
  briefLabel: { vi: "ĐỀ BÀI", en: "THE BRIEF" },
  problemsLabel: { vi: "PHÂN TÍCH", en: "ANALYSIS" },
  problemsTitle: { vi: "Cách mình đặc tả 3 bài toán", en: "How I specified the 3 problems" },
  problems: [
    {
      n: "01",
      title: { vi: "Khóa tồn kho theo thời gian thực", en: "Real-time inventory locking" },
      desc: {
        vi: "Khi người dùng chọn mua, kho bị khóa tối đa 300 giây để chờ thanh toán; hết hạn thì tự nhả kho.",
        en: "When a buyer chooses an item, stock is locked for up to 300 seconds pending payment; it is released automatically on expiry.",
      },
      points: {
        vi: [
          "Atomic Lock trong 1 transaction, hạn tính ở server (expires_at) → không bán quá tồn (Overselling = 0)",
          "Late Webhook sau khi hết hạn: không cấp QR, tự hoàn tiền 100%",
          "Mỗi Buyer tối đa 1 đơn Pending Payment, tối đa 5 túi/đơn",
          "Refund API lỗi: retry 3 lần (Exponential Backoff) rồi chuyển Admin xử lý",
        ],
        en: [
          "Atomic Lock in a single transaction, expiry computed server-side (expires_at) → no overselling (Overselling = 0)",
          "Late Webhook after expiry: no QR issued, automatic 100% refund",
          "Max 1 Pending Payment order per Buyer, max 5 boxes per order",
          "Refund API failure: retry 3 times (Exponential Backoff) then escalate to Admin",
        ],
      },
    },
    {
      n: "02",
      title: { vi: "Xác thực nhận hàng tại quầy", en: "Self pick-up verification" },
      desc: {
        vi: "Sinh mã QR và OTP dùng một lần cho người mua; thu ngân quét mã để hoàn tất đơn.",
        en: "A one-time QR and OTP is generated for the buyer; the cashier scans the code to complete the order.",
      },
      points: {
        vi: [
          "QR token 128-bit + OTP 6 số dự phòng khi camera lỗi",
          "Idempotency Key chống bấm trùng; mã đã dùng trả ERR_CODE_USED",
          "Nhập sai OTP 5 lần khóa 60 giây; Cashier chỉ quét đơn của cửa hàng mình",
          "Giao thiếu (Partial Pick-up) hoàn tiền phần thiếu; quá 21h15 chốt No-show",
        ],
        en: [
          "128-bit QR token + 6-digit OTP fallback when the camera fails",
          "Idempotency Key prevents double-submits; used codes return ERR_CODE_USED",
          "5 wrong OTP attempts lock input for 60 seconds; Cashier can only scan orders of their own store",
          "Partial Pick-up refunds the missing portion; after 21:15 the order closes as No-show",
        ],
      },
    },
    {
      n: "03",
      title: { vi: "Khiếu nại, hoàn tiền & đối soát", en: "Complaints, refunds & settlement" },
      desc: {
        vi: "Tiếp nhận khiếu nại đồ ăn hư hỏng/không đúng mô tả và đối soát hoàn tiền giữa Sàn và Merchant.",
        en: "Handle complaints about spoiled or misdescribed food and reconcile refunds between the Platform and Merchants.",
      },
      points: {
        vi: [
          "Khiếu nại trong 2 giờ sau khi nhận, 3 lý do: SPOILED, EXPIRED_FOOD, MISSING_QTY; bắt buộc 1–5 ảnh",
          "CSKH xử lý trong SLA 24–48h, quá hạn tự Escalate lên Lead",
          "Sàn giữ tiền (Escrow), giải ngân T+3; đơn Disputed bị Hold Payout sang kỳ sau",
          "net_payout = gross − commission − refund_deduction − hold_amount",
        ],
        en: [
          "Complaint within 2 hours of pickup, 3 reasons: SPOILED, EXPIRED_FOOD, MISSING_QTY; 1–5 photos required",
          "Support resolves within a 24–48h SLA, auto-escalated to the Lead when overdue",
          "Platform holds funds (Escrow) and pays out at T+3; Disputed orders are held to the next cycle",
          "net_payout = gross − commission − refund_deduction − hold_amount",
        ],
      },
    },
  ],
  processLabel: { vi: "SƠ ĐỒ QUY TRÌNH", en: "PROCESS DIAGRAMS" },
  seqTitle: { vi: "Sequence – Khóa tồn kho 5 phút & Late Webhook", en: "Sequence – 5-minute lock & Late Webhook" },
  seqDesc: {
    vi: "Luồng đặt hàng, khóa kho, thanh toán và xử lý Webhook trễ giữa Buyer, hệ thống, Scheduler và Payment Gateway.",
    en: "Order, inventory lock, payment and late-Webhook handling between Buyer, system, Scheduler and Payment Gateway.",
  },
  sw1Title: { vi: "Swimlane – Nhận hàng tại quầy", en: "Swimlane – Counter pickup" },
  sw1Desc: {
    vi: "Sơ đồ UML Activity Swimlane tương tác (HTML): Buyer, Cashier và Backend trong luồng quét QR/OTP, giao thiếu, hết hàng, No-show.",
    en: "Interactive UML Activity Swimlane (HTML): Buyer, Cashier and Backend across QR/OTP scanning, partial pickup, out-of-stock and No-show.",
  },
  sw2Title: { vi: "Swimlane – Khiếu nại & Đối soát", en: "Swimlane – Complaint & Settlement" },
  sw2Desc: {
    vi: "Sơ đồ UML Activity Swimlane tương tác (HTML): Buyer, CSKH/Admin và Backend trong luồng khiếu nại, hoàn tiền và đối soát T+3.",
    en: "Interactive UML Activity Swimlane (HTML): Buyer, Support/Admin and Backend across complaint, refund and T+3 settlement.",
  },
  openFull: { vi: "Mở toàn màn hình", en: "Open full screen" },
  fullSrs: { vi: "Xem SRS đầy đủ", en: "View full SRS" },
  fullDiagram: { vi: "Xem diagram đầy đủ", en: "View full diagrams" },
  fullWireframe: { vi: "Xem wireframe đầy đủ", en: "View full wireframe" },
  modelLabel: { vi: "MÔ HÌNH HÓA", en: "MODELING" },
  ucTitle: { vi: "Use Case Diagram", en: "Use Case Diagram" },
  ucDesc: {
    vi: "13 Use Case chia theo 4 module: Deal & Tồn kho, Đặt hàng, Nhận hàng, Khiếu nại & Đối soát.",
    en: "13 Use Cases grouped in 4 modules: Deal & Inventory, Ordering, Pickup, Complaint & Settlement.",
  },
  erdTitle: { vi: "ERD", en: "ERD" },
  erdDesc: {
    vi: "Các thực thể chính: users, stores, deals, inventory_locks, orders, order_items, transactions, disputes, settlement_batches.",
    en: "Main entities: users, stores, deals, inventory_locks, orders, order_items, transactions, disputes, settlement_batches.",
  },
  wfLabel: { vi: "WIREFRAME & SCREEN FLOW", en: "WIREFRAME & SCREEN FLOW" },
  wfTitle: { vi: "5 màn hình M1 – M5", en: "5 screens M1 – M5" },
  wfDesc: {
    vi: "Wireframe tương tác cho Buyer và Cashier: Deal Giờ Vàng → Xác nhận đơn (đếm ngược 05:00) → QR/OTP nhận hàng → Quét tại quầy → Khiếu nại ≤ 2 giờ.",
    en: "Interactive wireframe for Buyer and Cashier: Golden-hour Deals → Order confirmation (05:00 countdown) → QR/OTP pickup → Counter scan → Complaint ≤ 2 hours.",
  },
  srsLabel: { vi: "TÀI LIỆU & LIÊN KẾT", en: "DOCUMENTS & LINKS" },
  srsTitle: { vi: "Xem tài liệu đầy đủ", en: "View the full deliverables" },
  srsDesc: {
    vi: "SRS gồm: Tổng quan, Business Rules, Use Case & State Machine, đặc tả 3 bài toán, Input Rules, Permission Matrix, Error Catalogue, NFR, ERD, Screen Flow và Traceability.",
    en: "The SRS covers: Overview, Business Rules, Use Cases & State Machines, specs for the 3 problems, Input Rules, Permission Matrix, Error Catalogue, NFR, ERD, Screen Flow and Traceability.",
  },
  links: [
    {
      href: "https://docs.google.com/document/d/1AvnzKYmtpZfO_OgsNvCpsE5JA199zAp3F8Ea58gfBX8/edit?usp=sharing",
      label: { vi: "Xem SRS", en: "View SRS" },
    },
    {
      href: "https://www.figma.com/make/DKn0iz5UfFZHfKgyiitTdq/V%E1%BA%BD-Wireframe-nghi%E1%BB%87p-v%E1%BB%A5?t=Catjy30WKn4WnR8H-20&fullscreen=1&preview-route=%2F%23M2",
      label: { vi: "Xem Wireframe", en: "View Wireframe" },
    },
    {
      href: "https://drive.google.com/file/d/1OaN1uqn5CFwu74xkLTkxwTWLyPiowuHc/view?usp=sharing",
      label: { vi: "Xem Diagram", en: "View Diagrams" },
    },
  ],
  outcomesLabel: { vi: "KẾT QUẢ", en: "OUTCOMES" },
  outcomesTitle: { vi: "Phạm vi tài liệu đã bàn giao", en: "Delivered documentation scope" },
  metrics: [
    { end: 3, vi: "Bài toán lõi được đặc tả", en: "Core problems specified" },
    { end: 13, vi: "Use Case", en: "Use Cases" },
    { end: 8, vi: "Business Rules", en: "Business Rules" },
    { end: 5, vi: "Màn hình wireframe", en: "Wireframe screens" },
  ],
};

function FullLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="mt-8">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
      >
        {label}
        <span>↗</span>
      </a>
    </div>
  );
}

function Embed({
  src,
  title,
  height,
  openLabel,
}: {
  src: string;
  title: string;
  height: number;
  openLabel: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 md:p-4">
      <div className="flex justify-end mb-3">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          {openLabel} ↗
        </a>
      </div>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="w-full rounded-xl border border-[var(--line)] bg-white"
        style={{ height }}
      />
    </div>
  );
}

export default function FoodRescueCaseStudy() {
  const { language, t } = useLanguage();
  const x = (v: L) => v[language];

  const SECTIONS = [
    { id: "de-bai", label: x(C.nav.brief) },
    { id: "vai-tro", label: x(C.nav.role) },
    { id: "bai-toan", label: x(C.nav.problems) },
    { id: "quy-trinh", label: x(C.nav.process) },
    { id: "mo-hinh", label: x(C.nav.model) },
    { id: "wireframe", label: x(C.nav.wireframe) },
    { id: "srs", label: x(C.nav.srs) },
    { id: "ket-qua", label: x(C.nav.outcomes) },
  ];

  return (
    <div>
      <CaseStudyNav sections={SECTIONS} />

      {/* HEADER */}
      <div className="container-page py-16 md:py-20">
        <FadeIn>
          <Link href="/du-an" className="text-sm font-medium text-[var(--ink-faint)] hover:text-[var(--primary)]">
            {t("projects.backAll")}
          </Link>
          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <span className="font-mono-tag text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--secondary)]">
              {x(C.tag).toUpperCase()}
            </span>
            <span className="text-xs text-[var(--ink-faint)]">{C.period}</span>
          </div>
          <h1 className="font-display text-3xl md:text-[2.75rem] leading-tight font-semibold tracking-tight mt-4 max-w-3xl">
            {x(C.title)}
          </h1>
          <p className="text-[var(--ink-soft)] leading-relaxed max-w-2xl mt-5">{x(C.desc)}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {C.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)] font-mono-tag"
              >
                {tech}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* ĐỀ BÀI */}
      <div id="de-bai" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-4">{C.briefLabel[language]}</p>
          <div className="rounded-2xl border-2 border-[var(--primary)] bg-[var(--surface)] p-7 md:p-10 shadow-lg">
            <h2 className="font-display text-xl md:text-2xl font-semibold leading-snug">
              ĐỀ BÀI: Nền tảng Giải cứu Thực phẩm Cận Date Giờ Vàng (Food Rescue Marketplace)
            </h2>
            <div className="mt-6 space-y-4 text-[var(--ink-soft)] leading-relaxed">
              <p>
                <strong className="text-[var(--ink)]">Domain:</strong> E-commerce / F&amp;B / Food Waste Reduction.
              </p>
              <p>
                <strong className="text-[var(--ink)]">Bối cảnh &amp; Giả định:</strong> Các chuỗi F&amp;B, tiệm bánh, siêu thị thường có lượng thực phẩm dư cuối ngày vẫn đảm bảo chất lượng. Hệ thống đóng vai trò sàn kết nối giúp người bán tạo các &quot;Túi mù&quot; (Blind Box) hoặc bán giảm giá theo khung giờ cố định (18h00 - 21h00), người mua đặt hàng và lấy trực tiếp hoặc giao gần.
              </p>
              <p className="font-semibold text-[var(--ink)]">Bài toán cần giải quyết:</p>
              <ul className="space-y-3 list-disc pl-5">
                <li>
                  <strong className="text-[var(--ink)]">Khóa tồn kho theo thời gian thực (Real-time Inventory Locking):</strong> Khi người dùng chọn mua sản phẩm cận date/túi mù, hệ thống cần tạm khóa tồn kho trong 5 phút để chờ thanh toán. Hết 5 phút chưa thanh toán sẽ tự động hoàn tồn kho.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Luồng xác thực nhận hàng tại quầy (Self Pick-up Verification):</strong> Sinh mã QR/OTP dùng 1 lần cho người mua đến nhận đồ tại cửa hàng, thu ngân quét mã để hoàn tất đơn.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Xử lý sự cố chất lượng:</strong> Quy trình tiếp nhận khiếu nại (đồ ăn hư hỏng/không đúng mô tả) và luồng hoàn tiền/đối soát giữa Sàn và Merchant.
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* VAI TRÒ */}
      <div id="vai-tro" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">{x(C.roleLabel)}</p>
        </FadeIn>
        <Stagger className="grid sm:grid-cols-2 gap-5">
          {C.roles.map((r, i) => (
            <FadeIn key={r.title.en}>
              <div className="lift h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <span className="font-mono-tag text-xs text-[var(--ink-faint)]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display font-semibold mt-2 mb-2">{x(r.title)}</h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">{x(r.desc)}</p>
              </div>
            </FadeIn>
          ))}
        </Stagger>
      </div>

      {/* 3 BÀI TOÁN */}
      <div id="bai-toan" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">{x(C.problemsLabel)}</p>
          <h2 className="font-display text-2xl font-semibold mb-2">{x(C.problemsTitle)}</h2>
          <div className="mb-8" />
        </FadeIn>
        <Stagger className="grid lg:grid-cols-3 gap-5">
          {C.problems.map((p) => (
            <FadeIn key={p.n}>
              <div className="lift h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <span className="font-mono-tag text-xs text-[var(--ink-faint)]">{p.n}</span>
                <h3 className="font-display font-semibold mt-2 mb-2">{x(p.title)}</h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed mb-4">{x(p.desc)}</p>
                <ul className="space-y-2">
                  {p.points[language].map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-[var(--ink-soft)] leading-relaxed">
                      <span className="text-[var(--primary)] shrink-0">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </Stagger>
        <FadeIn>
          <FullLink href={C.links[0].href} label={x(C.fullSrs)} />
        </FadeIn>
      </div>

      {/* SƠ ĐỒ QUY TRÌNH */}
      <div id="quy-trinh" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">{x(C.processLabel)}</p>
          <h2 className="font-display text-2xl font-semibold mb-2">{x(C.seqTitle)}</h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">{x(C.seqDesc)}</p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/tui-mu/sequence-khoa-kho.png" alt={x(C.seqTitle)} className="w-full h-auto" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-12">{x(C.sw1Title)}</h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">{x(C.sw1Desc)}</p>
          <Embed
            src="/diagrams/swimlane-nhan-hang.html"
            title={x(C.sw1Title)}
            height={680}
            openLabel={x(C.openFull)}
          />
        </FadeIn>

        <FadeIn delay={0.15}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-12">{x(C.sw2Title)}</h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">{x(C.sw2Desc)}</p>
          <Embed
            src="/diagrams/swimlane-khieu-nai-doi-soat.html"
            title={x(C.sw2Title)}
            height={680}
            openLabel={x(C.openFull)}
          />
        </FadeIn>
        <FadeIn>
          <FullLink href={C.links[2].href} label={x(C.fullDiagram)} />
        </FadeIn>
      </div>

      {/* USE CASE & ERD */}
      <div id="mo-hinh" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">{x(C.modelLabel)}</p>
          <h2 className="font-display text-2xl font-semibold mb-2">{x(C.ucTitle)}</h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">{x(C.ucDesc)}</p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/tui-mu/usecase.png" alt="Use Case Diagram" className="w-full h-auto" />
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-12">{x(C.erdTitle)}</h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">{x(C.erdDesc)}</p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/tui-mu/erd.png" alt="ERD" className="w-full h-auto" />
          </div>
        </FadeIn>
        <FadeIn>
          <FullLink href={C.links[2].href} label={x(C.fullDiagram)} />
        </FadeIn>
      </div>

      {/* WIREFRAME */}
      <div id="wireframe" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">{x(C.wfLabel)}</p>
          <h2 className="font-display text-2xl font-semibold mb-2">{x(C.wfTitle)}</h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">{x(C.wfDesc)}</p>
          <Embed
            src="/wireframe-tui-mu/index.html"
            title={x(C.wfTitle)}
            height={760}
            openLabel={x(C.openFull)}
          />
          <FullLink href={C.links[1].href} label={x(C.fullWireframe)} />
        </FadeIn>
      </div>

      {/* SRS */}
      <div id="srs" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">{x(C.srsLabel)}</p>
          <h2 className="font-display text-2xl font-semibold mb-2">{x(C.srsTitle)}</h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">{x(C.srsDesc)}</p>
          <div className="flex flex-wrap gap-3 mt-2">
            {C.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
              >
                {x(l.label)}
                <span>↗</span>
              </a>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* KẾT QUẢ */}
      <div id="ket-qua" className="container-page pb-24 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">{x(C.outcomesLabel)}</p>
          <h2 className="font-display text-2xl font-semibold mb-6">{x(C.outcomesTitle)}</h2>
        </FadeIn>
        <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {C.metrics.map((m) => (
            <FadeIn key={m.en}>
              <div className="lift h-full rounded-2xl bg-[var(--ink)] p-8">
                <p className="font-display text-3xl font-semibold text-white">
                  <Counter end={m.end} duration={2} />
                </p>
                <p className="text-sm text-white/60 mt-1">{x(m)}</p>
              </div>
            </FadeIn>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
