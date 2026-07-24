const LANES = [
  { label: "Nhân viên kho", y: 40 },
  { label: "Quản lý kho", y: 160 },
  { label: "Hệ thống", y: 280 },
];

export default function SwimlaneDiagram() {
  return (
    <svg
      viewBox="0 0 900 400"
      className="w-full h-auto"
      role="img"
      aria-label="Sơ đồ swimlane quy trình nhập kho: Nhân viên kho tạo phiếu nhập, Quản lý kho phê duyệt, Hệ thống cập nhật tồn kho"
    >
      {/* lane backgrounds */}
      <rect x="0" y="0" width="900" height="120" fill="var(--surface-2)" />
      <rect x="0" y="120" width="900" height="120" fill="var(--surface)" />
      <rect x="0" y="240" width="900" height="120" fill="var(--surface-2)" />
      {[0, 120, 240, 360].map((y) => (
        <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="var(--line)" strokeWidth="1" />
      ))}

      {/* lane labels */}
      {LANES.map((lane) => (
        <text
          key={lane.label}
          x="18"
          y={lane.y}
          fontSize="11"
          fontWeight="600"
          fill="var(--ink-soft)"
          className="font-mono-tag"
          letterSpacing="0.4"
        >
          {lane.label.toUpperCase()}
        </text>
      ))}

      {/* Lane 1: Nhân viên kho */}
      <g>
        <rect x="40" y="55" width="130" height="46" rx="23" className="node-terminal" />
        <text x="105" y="82" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          Nhận hàng về kho
        </text>

        <rect x="230" y="50" width="150" height="56" className="node-process" />
        <text x="305" y="75" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          Lập phiếu
        </text>
        <text x="305" y="90" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          nhập kho
        </text>
      </g>

      {/* Lane 2: Quản lý kho */}
      <g>
        <path d="M545 145 L 600 172 L 545 199 L 490 172 Z" className="node-process" fill="var(--surface)" />
        <text x="545" y="169" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">
          Duyệt
        </text>
        <text x="545" y="182" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">
          phiếu?
        </text>
      </g>

      {/* Lane 3: Hệ thống */}
      <g>
        <rect x="660" y="255" width="170" height="56" className="node-process" style={{ borderColor: "var(--accent)" }} />
        <text x="745" y="280" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          Cập nhật số lượng
        </text>
        <text x="745" y="295" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          tồn kho (SQL Server)
        </text>

        <rect x="380" y="255" width="150" height="56" rx="10" className="node-process" />
        <text x="455" y="280" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          Ghi nhận log
        </text>
        <text x="455" y="295" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          giao dịch
        </text>
      </g>

      {/* connectors */}
      <g fill="none">
        <path className="connector-flow" d="M170 78 H 228" />
        <path className="connector-flow" d="M380 78 C 460 78, 460 140, 500 165" />
        <path className="connector-flow" d="M545 199 V 240 C 545 250, 555 255, 570 255 H 655" />
        <text x="555" y="222" fontSize="10" fill="var(--ink-faint)" className="font-mono-tag">
          đạt
        </text>
        <path className="connector-line" strokeDasharray="4 4" d="M490 172 C 440 172, 400 200, 380 235 C 370 250, 370 265, 378 275" />
        <text x="400" y="195" fontSize="10" fill="var(--ink-faint)" className="font-mono-tag">
          từ chối
        </text>
        <path className="connector-flow" d="M660 283 H 535" />
      </g>

      {/* arrowheads */}
      <g fill="var(--primary)">
        <path d="M228 78 L 219 73 L 219 83 Z" />
        <path d="M498 166 L 490 158 L 486 168 Z" />
        <path d="M655 255 L 650 246 L 660 246 Z" />
        <path d="M535 283 L 544 278 L 544 288 Z" />
      </g>
      <path d="M379 274 L 371 268 L 380 264 Z" fill="var(--ink-faint)" />
    </svg>
  );
}
