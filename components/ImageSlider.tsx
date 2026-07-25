"use client";

import { useState } from "react";

type Props = {
    images: { src: string; alt: string; caption?: string }[];
};

export default function ImageSlider({ images }: Props) {
    const [current, setCurrent] = useState(0);
    const [dir, setDir] = useState<"left" | "right">("right");
    const [animating, setAnimating] = useState(false);

    const go = (next: number, direction: "left" | "right") => {
        if (animating) return;
        setDir(direction);
        setAnimating(true);
        setTimeout(() => {
            setCurrent(next);
            setAnimating(false);
        }, 300);
    };

    const prev = () => go(current === 0 ? images.length - 1 : current - 1, "left");
    const next = () => go(current === images.length - 1 ? 0 : current + 1, "right");

    return (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
            {/* Image area */}
            <div className="relative overflow-hidden">
                <div
                    className="transition-all duration-300"
                    style={{
                        opacity: animating ? 0 : 1,
                        transform: animating
                            ? `translateX(${dir === "right" ? "-40px" : "40px"})`
                            : "translateX(0)",
                    }}
                >
                    <img
                        src={images[current].src}
                        alt={images[current].alt}
                        className="w-full h-auto object-contain"
                    />
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--line)]">
                <button
                    onClick={prev}
                    className="w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                >
                    ←
                </button>

                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => go(i, i > current ? "right" : "left")}
                                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                                style={{
                                    background: i === current ? "var(--primary)" : "var(--line-strong)",
                                    transform: i === current ? "scale(1.4)" : "scale(1)",
                                }}
                            />
                        ))}
                    </div>
                    <span className="font-mono-tag text-xs text-[var(--ink-faint)]">
                        {current + 1} / {images.length}
                    </span>
                </div>

                <button
                    onClick={next}
                    className="w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                >
                    →
                </button>
            </div>

            {/* Caption */}
            {images[current].caption && (
                <div className="px-5 pb-4">
                    <p className="text-xs text-[var(--ink-faint)] text-center">{images[current].caption}</p>
                </div>
            )}
        </div>
    );
}