"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

type RevealProps = {
    children: ReactNode;
    delay?: number;
    duration?: number;
    y?: number;
    x?: number;
    scale?: number;
    once?: boolean;
    className?: string;
};

export function FadeIn({
    children,
    delay = 0,
    duration = 0.6,
    y = 30,
    x = 0,
    scale = 1,
    once = true,
    className = "",
}: RevealProps) {
    return (
        <motion.div
            className={className}
            initial={{
                opacity: 0,
                y,
                x,
                scale,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
            }}
            viewport={{ once, amount: 0.15 }}
            transition={{
                duration,
                delay,
                ease: "easeOut",
            }}
        >
            {children}
        </motion.div>
    );
}

const stagger: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

export function Stagger({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
        >
            {children}
        </motion.div>
    );
}

export function HoverCard({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            whileHover={{
                y: -8,
                scale: 1.015,
            }}
            transition={{
                duration: 0.25,
            }}
        >
            {children}
        </motion.div>
    );
}

export function MagneticButton({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            whileHover={{
                y: -3,
                scale: 1.04,
            }}
            whileTap={{
                scale: 0.97,
            }}
            transition={{
                type: "spring",
                stiffness: 320,
                damping: 18,
            }}
        >
            {children}
        </motion.div>
    );
}