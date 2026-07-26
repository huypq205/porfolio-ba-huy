"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FadeIn, Stagger } from "@/components/Motion";
import Counter from "@/components/Counter";
import UseCaseAccordion, { type UseCaseData } from "@/components/UseCaseAccordion";

const SECTIONS = [
  { id: "vai-tro", label: "Vai trò & Trách nhiệm" },
  { id: "quy-trinh", label: "Quy trình nghiệp vụ" },
  { id: "use-case", label: "Use Case Diagram" },
  { id: "use-case-tieu-bieu", label: "Use Case tiêu biểu" },
  { id: "mockup", label: "Màn hình Mockup" },
  { id: "ket-qua", label: "Kết quả" },
];

const USE_CASES: UseCaseData[] = [
  {
    id: "UC-PUR-001",
    actor: "Purchase Staff",
    title: "Tạo yêu cầu báo giá / Request for Quotation (RFQ)",
    trigger: "Click nút 'Tạo mới' tại Danh sách yêu cầu báo giá hoặc 'Tạo RFQ' tại trang 'Chi tiết yêu cầu bổ sung hàng'.",
    note: "Dữ liệu báo giá sau khi khởi tạo sẽ ở trạng thái Draft (Nháp).",
    userStories: [
      "As a viên mua hàng (Purchase Staff), I want tạo báo giá mới so that tôi có thể yêu cầu giá từ nhà cung cấp.",
      "As a viên mua hàng (Purchase Staff), I want tạo báo giá từ yêu cầu bổ sung hàng so that tôi có thể tái sử dụng dữ liệu từ yêu cầu bổ sung hàng (Replenishment Request) có sẵn.",
    ],
    conditions: {
      pre: [
        "Người dùng đã đăng nhập quyền Purchase Staff (Nhân viên mua hàng) hoặc Admin.",
        "Hệ thống kết nối cơ sở dữ liệu bình thường.",
        "Đã có sẵn dữ liệu Nhà cung cấp (Vendor), Sản phẩm (Product), Kho (Warehouse) và Tồn kho (Inventory).",
      ],
      post: [
        "Bản ghi báo giá mới được tạo và lưu vào CSDL.",
        "Danh sách chi tiết yêu cầu (RFQ Detail) được lưu thành công.",
        "Trạng thái báo giá đặt về Nháp(Draft).",
        "Báo giá mới xuất hiện trong danh sách Yêu cầu báo giá.",
      ],
    },
    flow: [
      "Người dùng điều hướng đến Yêu cầu báo giá và bấm Tạo mới.",
      "Hệ thống hiển thị màn hình Create Quotation.",
      "Người dùng chọn Nhà cung cấp và chọn Ngày đặt hàng / Ngày nhận yêu cầu.",
      "Người dùng thêm một hoặc nhiều dòng sản phẩm (Sản phẩm, Số lượng, Đơn giá phải disable, không được ghi lên).",
      "Người dùng bấm Lưu RFQ.",
      "Hệ thống kiểm tra dữ liệu và lưu thông tin vào các bảng Quotation & QuotationDetail.",
      "Hệ thống chuyển trạng thái về Draft, hiển thị thông báo thành công và chuyển đến màn hình chi tiết.",
    ],
    validation: [
      "Bắt buộc chọn Nhà cung cấp.",
      "Ngày đặt hàng và Ngày nhận yêu cầu phải hợp lệ.",
      "Ngày nhận yêu cầu phải lớn hơn hoặc bằng Ngày đặt hàng.",
      "Số lượng phải lớn hơn 0.",
      "Phải có ít nhất 1 dòng sản phẩm được thêm vào báo giá.",
    ],
    abnormal: [
      { case: "Thiếu trường bắt buộc", message: "Vui lòng không bỏ sót mục này." },
      { case: "Số lượng <= 0", message: "Số lượng phải >= 0." },
      { case: "Lỗi kết nối CSDL", message: "Chưa tạo được phiếu. Vui lòng thử lại sau" },
    ],
  },
  // Thêm UC tiếp theo vào đây theo cùng cấu trúc
  {
    id: "UC-PUR-002",
    actor: "Nhân viên mua hàng",
    title: "Xem chi tiết báo giá (RFQ Detail)",
    trigger: "Người dùng chọn một báo giá từ Danh sách báo giá hoặc vừa tạo mới một báo giá thành công.",
    note: "Màn hình chỉ hiển thị dữ liệu ở chế độ xem — Chỉ chỉnh sửa được khi đang còn ở trạng thái Nháp(Draft). Các thao tác phụ (gửi email, sao chép) được thực hiện qua nút bấm.",
    userStories: [
      "As a Nhân viên mua hàng (Purchase Staff), I want to xem chi tiết báo giá so that tôi có thể kiểm tra giá sản phẩm và số lượng.",
      "As a Nhân viên mua hàng (Purchase Staff), I want to gửi báo giá đến nhà cung cấp qua email so that nhà cung cấp có thể xem xét và phản hồi báo giá.",
      "As a Nhân viên mua hàng (Purchase Staff), I want to sao chép một báo giá hiện có so that tôi có thể tạo nhanh một báo giá mới mà không cần nhập lại toàn bộ thông tin.",
    ],
    conditions: {
      pre: [
        "Người dùng đã đăng nhập với quyền Purchase Staff (Nhân viên mua hàng) hoặc Admin.",
        "Báo giá được chọn phải tồn tại trong cơ sở dữ liệu.",
      ],
      post: [
        "Không có dữ liệu nào bị thay đổi khi chỉ xem chi tiết.",
        "Người dùng có thể quay lại Danh sách báo giá.",
        "Nếu thực hiện gửi email — hệ thống xử lý và cập nhật trạng thái báo giá thành Đã gửi.",
        "Nếu thực hiện sao chép — hệ thống tạo một báo giá mới ở trạng thái Nháp.",
      ],
    },
    flow: [
      "Người dùng đăng nhập vào hệ thống.",
      "Người dùng điều hướng đến màn hình Danh sách báo giá.",
      "Người dùng chọn một báo giá cụ thể.",
      "Hệ thống lấy dữ liệu từ bảng Quotation và QuotationDetail, hiển thị toàn bộ thông tin ở chế độ chỉ xem.",
      "Người dùng xem thông tin: Nhà cung cấp, Ngày đặt hàng, Ngày yêu cầu dự kiến, Người tạo, Kho, Trạng thái, Mã đặt hàng lại, Số lượng, Ghi chú và Nhóm mã báo giá.",
      "(Tùy chọn) Người dùng bấm Gửi qua Email — hệ thống gửi báo giá đến nhà cung cấp và cập nhật trạng thái thành Đã gửi.",
      "(Tùy chọn) Người dùng bấm Sao chép báo giá — hệ thống tạo bản sao ở trạng thái Nháp.",
      "Người dùng bấm Quay lại Danh sách báo giá để trở về.",
    ],
    validation: [
      "Mã báo giá phải tồn tại trong hệ thống.",
      "Báo giá phải thuộc kho mà người dùng có quyền truy cập.",
      "Chỉ báo giá có nhà cung cấp kèm địa chỉ email mới có thể dùng chức năng Gửi qua Email.",
    ],
    abnormal: [
      { case: "Mã báo giá không tồn tại", message: "Không tìm thấy báo giá." },
      { case: "Người dùng không có quyền truy cập", message: "Truy cập bị từ chối." },
      { case: "Gửi email thất bại", message: "Không thể gửi email báo giá. Vui lòng thử lại sau." },
      { case: "Lỗi hệ thống", message: "Không thể tải chi tiết báo giá. Vui lòng thử lại sau." },
    ],
  },
];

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
              className="text-[11px] font-medium transition-all duration-300 leading-tight max-w-[120px] text-left"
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

export default function WarehouseCaseStudy() {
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
              <span key={t} className="px-3 py-1.5 rounded-full bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-soft)] font-mono-tag">
                {t}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* VAI TRÒ */}
      <div id="vai-tro" className="container-page pb-20 scroll-mt-24">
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

      {/* QUY TRÌNH NGHIỆP VỤ */}
      <div id="quy-trinh" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            QUY TRÌNH NGHIỆP VỤ
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            Swimlane: Quy trình nhập kho (Inbound)
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            Mình mapping quy trình nhập kho với 4 actors - Nhân viên kho, Quản lý kho, Nhân viên mua hàng
            và Nhà cung cấp (External Actor) - từ quá trình tạo yêu cầu bổ sung hàng của Nhân viên kho đến
            khi xuất kho. Ở sprint thực hiện chức năng này, mình là người phụ trách hoàn toàn việc phân tích
            và tối ưu giải pháp cho nghiệp vụ nhập kho.
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-Purchase Swimlane.png" alt="Purchase Swimlane" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">
            Swimlane: Quy trình xuất kho (Outbound)
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            Sau khi phân tích, mình đã sơ đồ hóa quy trình xuất kho với 3 actors: Nhân viên kho, Nhân viên bán hàng
            và Khách hàng (External Actor). Có 2 lý do để mình quyết định bỏ đi actor Quản lý kho trong nghiệp vụ này:<br />
            1. Ở nghiệp vụ nhập kho, Quản lý kho phải là người trực tiếp đưa ra quyết định: mua hàng mới hay xin chuyển kho khi cần bổ sung hàng.<br />
            2. Ở nghiệp vụ xuất kho, sau khi Nhân viên bán hàng đã qua các bước và chốt giá thành công, thì họ nên bán càng sớm càng tốt để tối ưu dòng tiền.
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-Sale Swimlane.png" alt="Sale Swimlane" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">
            Swimlane: Quy trình chuyển kho (Transfer)
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            Quy trình này là quy trình khó nhất và cũng mất nhiều thời gian cũng như nguồn lực nhất để hoàn thiện.
            Nghiệp vụ chuyển kho đòi hỏi sự phối hợp nhịp nhàng và trơn tru giữa các vai trò của 2 hoặc
            nhiều kho khác nhau để tránh làm mất mát dữ liệu và tránh quá tải hệ thống.
          </p>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-Swimlane Transfer (1).png" alt="Transfer Swimlane" className="w-full h-full object-cover" />
          </div>
        </FadeIn>
      </div>

      {/* USE CASE DIAGRAM */}
      <div id="use-case" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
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
            <img src="/images/WMS All Diagram-[Use Case ] High Level Diagram.png" alt="High Level Diagram" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">Phân quyền cho nghiệp vụ nhập kho</h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-[Use Case] Purchase Management .png" alt="Purchase Use Case" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">Phân quyền cho nghiệp vụ xuất kho</h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-[Use Case]Sale Management.png" alt="Sale Use Case" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h2 className="font-display text-2xl font-semibold mb-2 mt-10">Phân quyền cho nghiệp vụ chuyển kho</h2>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 md:p-8">
            <img src="/images/WMS All Diagram-[Use Case] Transfer Management Module.png" alt="Transfer Use Case" className="w-full h-full object-cover" />
          </div>
        </FadeIn>

        {/* Nút xem full use case */}
        <FadeIn delay={0.25}>
          <div className="mt-8">
            {/* <a href="https://app.diagrams.net/#G1R-_rj0YLGOPZNb_ow5f6N6JbIuMIFKZ6#%7B%22pageId%22%3A%22STmDtZ04ut2qX6HvrKGS%22%7D"> Xem toàn bộ Use Case Diagram →</a> */}
            <a
              href="https://app.diagrams.net/#G1R-_rj0YLGOPZNb_ow5f6N6JbIuMIFKZ6#%7B%22pageId%22%3A%22STmDtZ04ut2qX6HvrKGS%22%7D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
            >
              Xem toàn bộ Diagram
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>

          </div>
        </FadeIn>
      </div>

      {/* USE CASE TIÊU BIỂU */}
      <div id="use-case-tieu-bieu" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            MỘT SỐ USE CASE TIÊU BIỂU
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            Đặc tả chi tiết một vài Use Case
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-8">
            Mỗi Use Case dưới đây được đặc tả đầy đủ theo chuẩn: User Story,
            điều kiện hệ thống, luồng thực hiện, quy tắc validation và xử lý ngoại lệ.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <UseCaseAccordion items={USE_CASES} />
        </FadeIn>
      </div>

      {/* MOCKUP */}
      <div id="mockup" className="container-page pb-20 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            MÀN HÌNH MOCKUP
          </p>
          <h2 className="font-display text-2xl font-semibold mb-2">
            40+ màn hình trực quan hóa sản phẩm của mình
          </h2>
          <p className="text-sm text-[var(--ink-soft)] max-w-2xl mb-6">
            Toàn bộ màn hình được thiết kế bằng Visily, vì giới hạn lưu trữ, mình chỉ có thể show 40+ mockup
            quan trọng nhất.
          </p>
          {/* <a href="https://app.visily.ai/projects/268b5911-1e23-43b6-9e12-6c6c5f44fd6f/boards/2674241">Xem toàn bộ Mockup →</a> */}
          <a
            href="https://app.visily.ai/projects/268b5911-1e23-43b6-9e12-6c6c5f44fd6f/boards/2674241"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 rounded-lg bg-[var(--primary)] px-5 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
          >
            Xem toàn bộ Mockup
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </FadeIn>
      </div>

      {/* KẾT QUẢ */}
      <div id="ket-qua" className="container-page pb-24 scroll-mt-24">
        <FadeIn>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2">
            THÀNH QUẢ CÁ NHÂN
          </p>
          <h2 className="font-display text-2xl font-semibold mb-6">
            Đóng góp của mình trong dự án
          </h2>
        </FadeIn>
        <Stagger className="grid sm:grid-cols-3 gap-5 mb-5">
          <FadeIn>
            <div className="lift h-full rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={6} duration={2} />
              </p>
              <p className="text-sm text-white/60 mt-1">thành viên team đã dẫn dắt</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={3} duration={2} />
              </p>
              <p className="text-sm text-white/60 mt-1">quy trình lõi được chuẩn hóa: Inbound, Outbound &amp; Transfer</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={40} duration={2} suffix="+" />
              </p>
              <p className="text-sm text-white/60 mt-1">màn hình mockup trực quan hóa sản phẩm</p>
            </div>
          </FadeIn>
        </Stagger>

        <FadeIn delay={0.1}>
          <p className="font-mono-tag text-xs tracking-widest text-[var(--primary)] mb-2 mt-10">
            THÀNH QUẢ DỰ ÁN
          </p>
          <h2 className="font-display text-2xl font-semibold mb-6">
            Những gì cả nhóm đạt được
          </h2>
        </FadeIn>
        <Stagger className="grid sm:grid-cols-3 gap-5">
          <FadeIn>
            <div className="lift h-full rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">MVP</p>
              <p className="text-sm text-white/60 mt-1">là giai đoạn dự án đã và đang đạt được</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={30} duration={2} suffix="%" />
              </p>
              <p className="text-sm text-white/60 mt-1">thời gian được tiết kiệm so với thao tác trên giấy tờ truyền thống</p>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="lift rounded-2xl bg-[var(--ink)] p-8">
              <p className="font-display text-3xl font-semibold text-white">
                <Counter end={70} duration={2} suffix="+" />
              </p>
              <p className="text-sm text-white/60 mt-1">màn hình mockup trực quan hóa sản phẩm</p>
            </div>
          </FadeIn>
        </Stagger>
      </div>
    </div>

  );
}