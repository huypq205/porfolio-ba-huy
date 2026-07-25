"use client";

import { animate, motion, useMotionValue, useTransform, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

type CounterProps = {
    end: number;
    duration?: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    className?: string;
};

export default function Counter({
    end,
    duration = 2,
    decimals = 0,
    prefix = "",
    suffix = "",
    className = "",
}: CounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => latest.toFixed(decimals));
    const display = useTransform(rounded, (value) => `${prefix}${value}${suffix}`);

    useEffect(() => {
        if (!isInView) return;
        const controls = animate(count, end, { duration, ease: "easeOut" });
        return () => controls.stop();
    }, [isInView, count, end, duration]);

    return (
        <motion.span ref={ref} className={className}>
            {display}
        </motion.span>
    );
}