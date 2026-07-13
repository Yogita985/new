import { useMemo } from "react";
import { motion } from "framer-motion";
import "./Background.css";

/**
 * Fixed full-page animated background:
 * - gradient mesh blobs (aurora)
 * - moving grid
 * - neon lines
 * - floating data points
 */
export default function Background() {
    const points = useMemo(
        () =>
            Array.from({ length: 28 }, () => ({
                left: Math.random() * 100,
                top: Math.random() * 100,
                size: Math.random() * 3 + 1,
                delay: Math.random() * 6,
                duration: Math.random() * 6 + 6,
                color: ["#00E5FF", "#14F195", "#7B61FF"][Math.floor(Math.random() * 3)],
            })),
        []
    );

    return (
        <div className="bg" aria-hidden>
            {/* base gradient */}
            <div className="bg-base" />

            {/* aurora blobs */}
            <motion.div
                className="bg-blob bg-blob--cyan"
                animate={{ x: [0, 80, -40, 0], y: [0, -60, 40, 0] }}
                transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="bg-blob bg-blob--green"
                animate={{ x: [0, -70, 50, 0], y: [0, 50, -30, 0] }}
                transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="bg-blob bg-blob--purple"
                animate={{ x: [0, 60, -50, 0], y: [0, -40, 60, 0] }}
                transition={{ duration: 38, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* moving grid */}
            <div className="bg-grid" />

            {/* neon scan lines */}
            <motion.div
                className="bg-scanline"
                animate={{ opacity: [0.15, 0.4, 0.15] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* floating data points */}
            {points.map((p, i) => (
                <motion.span
                    key={i}
                    className="bg-point"
                    style={{
                        left: `${p.left}%`,
                        top: `${p.top}%`,
                        width: p.size,
                        height: p.size,
                        background: p.color,
                        boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                    }}
                    animate={{ y: [0, -30, 0], opacity: [0, 1, 0] }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* vignette */}
            <div className="bg-vignette" />
        </div>
    );
}
