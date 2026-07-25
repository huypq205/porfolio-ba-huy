"use client";

import { useState } from "react";

type Condition = {
    pre: string[];
    post: string[];
};

type UseCaseData = {
    id: string;
    actor: string;
    title: string;
    trigger: string;
    note: string;
    userStories: string[];
    conditions: Condition;
    flow: string[];
    validation: string[];
    abnormal: { case: string; message: string }[];
};

function ChevronIcon({ open }: { open: boolean }) {
    return (
        <svg
            width="16" height="16" viewBox="0 0 16 16" fill="none"
            className="transition-transform duration-300 shrink-0"
            style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
            <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function UseCaseItem({ uc }: { uc: UseCaseData }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
            {/* Header — luôn hiển thị */}
            <div className="p-6">
                <div className="flex items-start gap-3 flex-wrap mb-3">
                    <span className="font-mono-tag text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--primary)]">
                        {uc.id}
                    </span>
                    <span className="font-mono-tag text-[10px] tracking-widest px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--ink-soft)]">
                        {uc.actor}
                    </span>
                </div>

                <h3 className="font-display font-semibold text-lg mb-2">{uc.title}</h3>

                <div className="flex flex-col sm:flex-row sm:items-start gap-2 mb-3">
                    <span className="font-mono-tag text-xs text-[var(--ink-faint)] shrink-0 mt-0.5">Trigger:</span>
                    <span className="text-sm text-[var(--ink-soft)]">{uc.trigger}</span>
                </div>

                <div className="rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-xs text-[var(--ink-soft)] border-l-2 border-[var(--primary)] mb-4">
                    <span className="font-semibold text-[var(--primary)]">Ghi chú: </span>
                    {uc.note}
                </div>

                <button
                    onClick={() => setOpen(!open)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line-strong)] text-xs font-semibold text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                >
                    {open ? "Thu gọn" : "Xem chi tiết đặc tả"}
                    <ChevronIcon open={open} />
                </button>
            </div>

            {/* Accordion content */}
            <div
                className="overflow-hidden transition-all duration-400"
                style={{ maxHeight: open ? "2000px" : "0px", opacity: open ? 1 : 0 }}
            >
                <div className="border-t border-[var(--line)] divide-y divide-[var(--line)]">

                    {/* 1. User Stories */}
                    <div className="px-6 py-5">
                        <p className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)] mb-3">
                            01 · USER STORIES
                        </p>
                        <ul className="space-y-2">
                            {uc.userStories.map((s, i) => (
                                <li key={i} className="flex gap-3 text-sm text-[var(--ink-soft)]">
                                    <span className="text-[var(--primary)] shrink-0">✓</span>
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 2. Conditions */}
                    <div className="px-6 py-5">
                        <p className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)] mb-3">
                            02 · ĐIỀU KIỆN HỆ THỐNG
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs font-semibold text-[var(--ink)] mb-2">Pre-conditions</p>
                                <ul className="space-y-1.5">
                                    {uc.conditions.pre.map((c, i) => (
                                        <li key={i} className="flex gap-2 text-xs text-[var(--ink-soft)]">
                                            <span className="text-[var(--ink-faint)] shrink-0 mt-0.5">—</span>
                                            {c}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-[var(--ink)] mb-2">Post-conditions</p>
                                <ul className="space-y-1.5">
                                    {uc.conditions.post.map((c, i) => (
                                        <li key={i} className="flex gap-2 text-xs text-[var(--ink-soft)]">
                                            <span className="text-[var(--ink-faint)] shrink-0 mt-0.5">—</span>
                                            {c}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* 3. Flow */}
                    <div className="px-6 py-5">
                        <p className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)] mb-3">
                            03 · LUỒNG THỰC HIỆN
                        </p>
                        <ol className="space-y-2.5">
                            {uc.flow.map((step, i) => (
                                <li key={i} className="flex gap-3 text-sm text-[var(--ink-soft)]">
                                    <span className="font-mono-tag text-xs text-[var(--primary)] shrink-0 mt-0.5 w-5">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* 4. Validation */}
                    <div className="px-6 py-5">
                        <p className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)] mb-3">
                            04 · QUY TẮC KIỂM TRA DỮ LIỆU
                        </p>
                        <ul className="space-y-2">
                            {uc.validation.map((v, i) => (
                                <li key={i} className="flex gap-3 text-sm text-[var(--ink-soft)]">
                                    <span className="text-[var(--ink-faint)] shrink-0">·</span>
                                    {v}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 5. Abnormal */}
                    <div className="px-6 py-5">
                        <p className="font-mono-tag text-[10px] tracking-widest text-[var(--secondary)] mb-3">
                            05 · XỬ LÝ LỖI &amp; NGOẠI LỆ
                        </p>
                        <div className="space-y-2">
                            {uc.abnormal.map((a, i) => (
                                <div key={i} className="flex gap-3 text-sm rounded-xl bg-[var(--surface-2)] px-4 py-3">
                                    <span className="text-[var(--ink-soft)] font-medium shrink-0">{a.case}:</span>
                                    <span className="font-mono-tag text-xs text-[var(--ink-faint)] mt-0.5">{a.message}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default function UseCaseAccordion({ items }: { items: UseCaseData[] }) {
    return (
        <div className="space-y-4">
            {items.map((uc) => (
                <UseCaseItem key={uc.id} uc={uc} />
            ))}
        </div>
    );
}

export type { UseCaseData };