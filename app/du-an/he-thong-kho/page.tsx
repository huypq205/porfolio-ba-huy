import type { Metadata } from "next";
import Link from "next/link";
import SwimlaneDiagram from "@/components/SwimlaneDiagram";
import UseCaseDiagram from "@/components/UseCaseDiagram";

export const metadata: Metadata = {
  title: "Hệ thống Quản lý Kho & Tồn kho Điện tử — Phạm Quang Huy",
};

const RESPONSIBILITIES = [
  {
    title: "Dẫn dắt đội ngũ",
    desc: "Quản lý 6 thành viên xuyên suốt vòng đời dự án, phân chia phạm vi công việc và theo dõi tiến độ bàn giao.",
  },
  {
    title: "Mô hình hóa quy trình",
    desc: "Phân tích và mapping các quy trình lõi (Inbound, Outbound & Inventory Transfer) bằng draw.io để dựng Use Case Diagram và Flowchart chi tiết.",
  },
  {
    title: "Thiết kế CSDL & hệ thống",
    desc: "Thiết kế schema CSDL phức tạp (ERD) và định nghĩa logic backend để đảm bảo luồng dữ liệu thông suốt giữa các module kho.",
  },
  {
    title: "UAT & bàn giao",
    desc: "Tham gia vào giai đoạn User Acceptance Testing với stakeholder, thu thập phản hồi và quản lý điều chỉnh yêu cầu trước khi đóng dự án.",
  },
];

export default function WarehouseCaseStudy() {
  return (
    <div>
      <div className="container-page py-16 md:py-20">
        <Link href="/du-an" className="text-sm font-medium text-[var(--ink-faint)] hover:text-[var(--primary)]">
          ← Tất cả dự án
        </Link>

        <div className="mt-6 flex items-center gap-3 flex-wrap">
          <span className="font-mono-tag text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--secondary)]">
            TEAM LEADER &amp; BA
          </span>
          <span className="text-xs text-[var(--ink-faint)]">11/2025 – 04/2026</span>
        </div>
        <h1 className="font-display text-3xl md:text-[2.75rem] leading-tight font-semibold tracking-tight mt-4 max-w-3xl">
          Hệ thống Quản lý đa Kho &amp; Tồn kho Điện tử
        </h1>
        <p className="text-[var(--ink-soft)] leading-relaxed max-w-2xl mt-5">
          Một hệ thống Java Web quản lý đa kho cho thiết bị điện tử, xây dựng cho bài
          toán thực tế: nhiều nhân viên nhập/xuất hàng đồng thời, cần đảm bảo tính
          toàn vẹn dữ liệu tồn kho và khả năng truy vết từng giao dịch. Dự án Quản lý Kho của nhóm mình đã hoàn thiện ở cấp độ MVP (Minimum Viable Product).
          Nhóm mình tập trung giải quyết triệt để bài toán cốt lõi nhất là luồng Nhập - Xuất - Chuyển kho và Master Data.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {["Java Web (Servlet)", "SQL Server", "Git", "NetBeans", "draw.io"].map((t) => (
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

      {/* Swimlane */}
      <div className="container-page pb-16">
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
          QUY TRÌNH NGHIỆP VỤ
        </p>
        <h2 className="font-display text-2xl font-semibold mb-2">
          Swimlane: Quy trình nhập kho (Inbound)
        </h2>
        <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
          Mình mapping quy trình nhập kho với 4 actors: Nhân viên kho, Quản lý kho, Nhân viên mua hàng
          và Nhà cung cấp(External Actor) từ quá trình tạo yêu cầu bổ sung hàng của Nhân viên kho đến
          khi xuất kho. Ở sprint thực hiện chức năng này, mình là người phụ trách hoàn toàn việc phân tích
          và tối ưu giải pháp cho nghiệp vụ nhập kho.
        </p>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
          <SwimlaneDiagram />
        </div>
        <br></br>
        <h2 className="font-display text-2xl font-semibold mb-2">
          Swimlane: Quy trình xuất kho (Outbound)
        </h2>
        <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
          Sau khi phân tích và tham khảo ý kiến từ giảng viên, chúng mình đã sơ đồ hóa
          quy trình xuất kho với 3 actors tham gia nghiệp vụ này: Nhân viên kho, Nhân viên bán hàng
          và Khách hàng(External Actor).
        </p>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
          <SwimlaneDiagram />
        </div>
      </div>

      {/* Use case */}
      <div className="container-page pb-16">
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
          USE CASE DIAGRAM
        </p>
        <h2 className="font-display text-2xl font-semibold mb-2">
          Phân quyền chức năng High Level Diagram
        </h2>
        <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
          Sẽ có 6 actors tham gia vào hệ thống: Admin, Quản lý kho,
          Nhân viên mua hàng, Nhân viên bán hàng, Nhân viên kho và Quản lý tổng.
        </p>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
          <UseCaseDiagram />
        </div>
        <br></br>
        <h2 className="font-display text-2xl font-semibold mb-2">
          Phân quyền cho nghiệp vụ nhập kho
        </h2>
        <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
          Ở nghiệp vụ này, Nhân viên kho, Nhân viên mua hàng và Quản lý kho sẽ là người trực tiếp tham gia
          vào quy trình nhập kho.
        </p>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
          <UseCaseDiagram />
        </div>
        <br></br>
      </div>

      {/* Outcome */}
      <div className="container-page pb-24">
        <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
          KẾT QUẢ CÁ Nhân
        </p>
        <div className="rounded-2xl bg-[var(--ink)] p-8 md:p-10 grid sm:grid-cols-3 gap-8">
          <div>
            <p className="font-display text-3xl font-semibold text-white">6</p>
            <p className="text-sm text-white/60 mt-1">thành viên team đã dẫn dắt</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-white">2</p>
            <p className="text-sm text-white/60 mt-1">quy trình lõi đã tham gia chuẩn hóa: Inbound(Nhập kho) &amp; Outbound Inventory</p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold text-white">40+</p>
            <p className="text-sm text-white/60 mt-1">màn hình mockup trực quan hóa sản phẩm</p>
          </div>
        </div>
        <br />
        <div className="container-page pb-24">
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-6">
            KẾT QUẢ
          </p>
          <div className="rounded-2xl bg-[var(--ink)] p-8 md:p-10 grid sm:grid-cols-3 gap-8">
            <div>
              <p className="font-display text-3xl font-semibold text-white">MVP</p>
              <p className="text-sm text-white/60 mt-1">là giai đoạn dự án đã và đang đạt được</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-white">3</p>
              <p className="text-sm text-white/60 mt-1">quy trình lõi được chuẩn hóa: Inbound(Nhập kho) &amp; Outbound Inventory &amp; Transfer</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-white">70+</p>
              <p className="text-sm text-white/60 mt-1">màn hình mockup trực quan hóa sản phẩm</p>
            </div>
          </div>
        </div>
      </div>
      );
}
