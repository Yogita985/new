import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { liveStats } from "../../data/portfolio";
import { getIcon } from "../../utils/icons";
import { useCountUp } from "../../hooks/useCountUp";
import { staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import "./LiveAnalytics.css";

// Generate a small random sparkline dataset per widget
function makeSpark(seed: number) {
    return Array.from({ length: 14 }, (_, i) => ({
        i,
        v: 30 + Math.sin(i * 0.6 + seed) * 18 + Math.random() * 14,
    }));
}

function Widget({ stat, index }: { stat: (typeof liveStats)[number]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });
    const count = useCountUp(stat.value, 2000, inView);
    const Icon = getIcon(stat.icon);
    const spark = makeSpark(index);

    // tilt on hover
    const mx = useMotionValue(0.5);
    const my = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 18 });
    const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 18 });

    const handleMove = (e: React.MouseEvent) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
    };
    const handleLeave = () => {
        mx.set(0.5);
        my.set(0.5);
    };

    // progress toward target (capped 0-100)
    const progress = Math.min(100, Math.max(0, (stat.value / stat.target) * 100));

    return (
        <motion.div
            ref={ref}
            className="live-widget"
            variants={staggerItem}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            whileHover={{ y: -8 }}
        >
            <div className="live-widget-grid-overlay" />
            <div className="live-widget-top">
                <div className="live-widget-icon" style={{ color: stat.color, borderColor: `${stat.color}55` }}>
                    <Icon />
                </div>
                <span className="live-widget-trend mono">
                    <span className="live-widget-trend-dot" style={{ background: stat.color }} />
                    LIVE
                </span>
            </div>

            <div className="live-widget-value mono" style={{ color: stat.color }}>
                {count}
                <span className="live-widget-suffix">{stat.suffix}</span>
            </div>
            <div className="live-widget-label">{stat.label}</div>

            <div className="live-widget-spark">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={spark} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
                        <defs>
                            <linearGradient id={`spark-${index}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={stat.color} stopOpacity={0.5} />
                                <stop offset="100%" stopColor={stat.color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Area
                            type="monotone"
                            dataKey="v"
                            stroke={stat.color}
                            strokeWidth={2}
                            fill={`url(#spark-${index})`}
                            isAnimationActive
                            animationDuration={1400}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="live-widget-footer">
                <span className="live-widget-delta mono" data-trend={stat.trend}>
                    {stat.trend === "up" ? "▲" : "▼"} {stat.delta}
                </span>
                <div className="live-widget-progress" aria-hidden>
                    <span
                        className="live-widget-progress-fill"
                        style={{ width: `${progress}%`, background: stat.color }}
                    />
                </div>
            </div>
        </motion.div>
    );
}

export default function LiveAnalytics() {
    return (
        <section className="live-analytics">
            <div className="container">
                <motion.div
                    className="live-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-eyebrow">Live KPIs</span>
                    <h2 className="section-title">Real-Time Analytics Panel</h2>
                    <p className="section-subtitle live-subtitle">
                        A live snapshot of impact across projects, pipelines, and platforms — metrics that update as the work evolves.
                    </p>
                </motion.div>

                <motion.div
                    className="live-status-bar mono"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.5, delay: 0.15 }}
                >
                    <span className="live-status-bar-item">
                        <span className="live-status-bar-pulse" />
                        STREAM ACTIVE
                    </span>
                    <span className="live-status-bar-item">REFRESH · 2s</span>
                    <span className="live-status-bar-item">SOURCE · ANALYTICS ENGINE</span>
                    <span className="live-status-bar-item live-status-bar-item--right">LATENCY · 12ms</span>
                </motion.div>

                <motion.div
                    className="live-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    {liveStats.map((stat, i) => (
                        <Widget key={stat.label} stat={stat} index={i} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
