"use client";

import { useLanguage } from "./LanguageProvider";

export default function FlowDiagram() {
  const { t } = useLanguage();

  return (
    <svg
      viewBox="0 0 920 300"
      className="w-full h-auto"
      role="img"
      aria-label={t("flow.ariaLabel")}
    >
      {/* connectors first, underneath nodes */}
      <g fill="none">
        <path className="connector-flow" d="M155 60 H 235" />
        <path className="connector-flow" d="M395 60 H 475" />
        <path className="connector-flow" d="M635 60 H 700" />
        <path className="connector-flow" d="M765 90 V 150" />
        <path className="connector-line" d="M735 190 C 600 240, 480 240, 315 90" strokeDasharray="4 4" />
      </g>

      {/* arrowheads */}
      <g fill="var(--primary)">
        <path d="M235 60 L 226 55 L 226 65 Z" />
        <path d="M475 60 L 466 55 L 466 65 Z" />
        <path d="M700 60 L 691 55 L 691 65 Z" />
        <path d="M765 150 L 760 141 L 770 141 Z" />
        <path d="M315 90 L 320 80 L 325 90 Z" fill="var(--ink-faint)" />
      </g>

      {/* 1. Terminal: business need */}
      <g>
        <rect x="10" y="30" width="145" height="60" rx="30" className="node-terminal" />
        <text x="82.5" y="55" textAnchor="middle" className="font-mono-tag" fontSize="9" fill="var(--primary)" letterSpacing="0.5">
          {t("flow.input")}
        </text>
        <text x="82.5" y="70" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--ink)">
          {t("flow.need1")}
        </text>
        <text x="82.5" y="83" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--ink)">
          {t("flow.need2")}
        </text>
      </g>

      {/* 2. Process: elicit & analyze */}
      <g>
        <rect x="240" y="30" width="155" height="60" className="node-process" />
        <text x="317.5" y="55" textAnchor="middle" className="font-mono-tag" fontSize="9" fill="var(--secondary)" letterSpacing="0.5">
          {t("flow.step1Tag")}
        </text>
        <text x="317.5" y="70" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--ink)">
          {t("flow.step1Title")}
        </text>
        <text x="317.5" y="83" textAnchor="middle" fontSize="11" fill="var(--ink-soft)">
          {t("flow.step1Desc")}
        </text>
      </g>

      {/* 3. Process: documentation */}
      <g>
        <rect x="480" y="30" width="155" height="60" className="node-process" />
        <text x="557.5" y="55" textAnchor="middle" className="font-mono-tag" fontSize="9" fill="var(--secondary)" letterSpacing="0.5">
          {t("flow.step2Tag")}
        </text>
        <text x="557.5" y="70" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--ink)">
          {t("flow.step2Title")}
        </text>
        <text x="557.5" y="83" textAnchor="middle" fontSize="11" fill="var(--ink-soft)">
          {t("flow.step2Desc")}
        </text>
      </g>

      {/* 4. Decision */}
      <g>
        <path
          d="M765 20 L 830 60 L 765 100 L 700 60 Z"
          className="node-process"
          fill="var(--surface)"
        />
        <text x="765" y="56" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          {t("flow.decision1")}
        </text>
        <text x="765" y="69" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
          {t("flow.decision2")}
        </text>
      </g>
      <text x="783" y="120" fontSize="10" fill="var(--ink-faint)" className="font-mono-tag">
        {t("flow.no")}
      </text>

      {/* 5. Terminal: solution */}
      <g>
        <rect x="693" y="150" width="145" height="60" rx="30" className="node-terminal" style={{ borderColor: "var(--accent)" }} />
        <text x="765.5" y="175" textAnchor="middle" className="font-mono-tag" fontSize="9" fill="var(--accent)" letterSpacing="0.5">
          {t("flow.output")}
        </text>
        <text x="765.5" y="190" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--ink)">
          {t("flow.solution1")}
        </text>
        <text x="765.5" y="203" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--ink)">
          {t("flow.solution2")}
        </text>
      </g>

      <text x="530" y="230" fontSize="10.5" fill="var(--ink-faint)" className="font-mono-tag">
        {t("flow.yes")}
      </text>
    </svg>
  );
}
