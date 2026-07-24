const USE_CASES = [
  { label: "Nhập kho", cy: 70 },
  { label: "Xuất kho", cy: 150 },
  { label: "Chuyển kho nội bộ", cy: 230 },
  { label: "Kiểm kê tồn kho", cy: 310 },
];

const MANAGER_ONLY = ["Duyệt phiếu xuất", "Xem báo cáo tổng hợp"];

export default function UseCaseDiagram() {
  return (
    <svg
      viewBox="0 0 780 420"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ Use Case hệ thống quản lý kho với hai tác nhân: Nhân viên kho và Quản lý kho"
    >
      {/* system boundary */}
      <rect x="200" y="20" width="440" height="360" rx="14" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="3 5" />
      <text x="420" y="45" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink-soft)" className="font-mono-tag" letterSpacing="0.4">
        HỆ THỐNG QUẢN LÝ KHO
      </text>

      {/* actor: nhan vien kho */}
      <g>
        <circle cx="55" cy="60" r="12" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
        <line x1="55" y1="72" x2="55" y2="105" stroke="var(--ink)" strokeWidth="1.6" />
        <line x1="30" y1="85" x2="80" y2="85" stroke="var(--ink)" strokeWidth="1.6" />
        <line x1="55" y1="105" x2="35" y2="130" stroke="var(--ink)" strokeWidth="1.6" />
        <line x1="55" y1="105" x2="75" y2="130" stroke="var(--ink)" strokeWidth="1.6" />
        <text x="55" y="150" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          Nhân viên
        </text>
        <text x="55" y="163" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          kho
        </text>
      </g>

      {/* actor: quan ly kho */}
      <g>
        <circle cx="55" cy="270" r="12" fill="none" stroke="var(--primary)" strokeWidth="1.6" />
        <line x1="55" y1="282" x2="55" y2="315" stroke="var(--primary)" strokeWidth="1.6" />
        <line x1="30" y1="295" x2="80" y2="295" stroke="var(--primary)" strokeWidth="1.6" />
        <line x1="55" y1="315" x2="35" y2="340" stroke="var(--primary)" strokeWidth="1.6" />
        <line x1="55" y1="315" x2="75" y2="340" stroke="var(--primary)" strokeWidth="1.6" />
        <text x="55" y="360" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          Quản lý
        </text>
        <text x="55" y="373" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          kho
        </text>
      </g>

      {/* use case ellipses - shared */}
      {USE_CASES.map((uc) => (
        <g key={uc.label}>
          <ellipse cx="330" cy={uc.cy} rx="105" ry="26" className="node-process" fill="var(--surface)" />
          <text x="330" y={uc.cy + 4} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ink)">
            {uc.label}
          </text>
          <line x1="100" y1="70" x2="225" y2={uc.cy} stroke="var(--line-strong)" strokeWidth="1.3" />
        </g>
      ))}

      {/* manager-only use cases */}
      {MANAGER_ONLY.map((label, i) => (
        <g key={label}>
          <ellipse cx="560" cy={110 + i * 90} rx="115" ry="26" className="node-process" style={{ borderColor: "var(--secondary)" }} />
          <text x="560" y={110 + i * 90 + 4} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--ink)">
            {label}
          </text>
          <line x1="100" y1="270" x2="450" y2={110 + i * 90} stroke="var(--line-strong)" strokeWidth="1.3" />
        </g>
      ))}

      <line x1="100" y1="270" x2="225" y2="230" stroke="var(--line-strong)" strokeWidth="1.3" />
    </svg>
  );
}
