import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { skills } from "../../data/portfolio";
import SectionHeading from "../shared/SectionHeading";
import { staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import { useCountUp } from "../../hooks/useCountUp";
import "./Skills.css";

function SkillCard({
    category,
    color,
    items,
}: {
    category: string;
    color: string;
    items: { name: string; proficiency: number }[];
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount: 0.4 });

    // average proficiency for the ring
    const avg = Math.round(items.reduce((a, b) => a + b.proficiency, 0) / items.length);
    const count = useCountUp(avg, 1800, inView);

    // circular progress math
    const R = 52;
    const C = 2 * Math.PI * R;
    const offset = C - (avg / 100) * C;

    // 3D tilt
    const mx = useMotionValue(0.5);
    const my = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 18 });
    const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 18 });

    const handleMove = (e: React.MouseEvent) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
    };
    const handleLeave = () => {
        mx.set(0.5);
        my.set(0.5);
    };

    return (
        <motion.div
            ref={ref}
            className="skill-card glass"
            variants={staggerItem}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            whileHover={{ y: -8 }}
        >
            <div className="skill-card-glow" style={{ background: color }} />

            <div className="skill-ring-wrap">
                <svg className="skill-ring" viewBox="0 0 120 120">
                    <defs>
                        <linearGradient id={`grad-${category}`} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor={color} />
                            <stop offset="100%" stopColor={color} stopOpacity={0.4} />
                        </linearGradient>
                    </defs>
                    <circle className="skill-ring-track" cx="60" cy="60" r={R} />
                    <motion.circle
                        className="skill-ring-progress"
                        cx="60"
                        cy="60"
                        r={R}
                        stroke={`url(#grad-${category})`}
                        strokeLinecap="round"
                        transform="rotate(-90 60 60)"
                        initial={{ strokeDashoffset: C }}
                        animate={inView ? { strokeDashoffset: offset } : {}}
                        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                </svg>
                <div className="skill-ring-center">
                    <span className="skill-ring-value mono" style={{ color }}>
                        {count}
                        <span className="skill-ring-pct">%</span>
                    </span>
                    <span className="skill-ring-label mono">AVG</span>
                </div>
            </div>

            <h3 className="skill-card-title">{category}</h3>

            <ul className="skill-items">
                {items.map((it) => (
                    <li className="skill-item" key={it.name}>
                        <span className="skill-item-name">{it.name}</span>
                        <span className="skill-item-bar">
                            <motion.span
                                className="skill-item-fill"
                                style={{ background: color }}
                                initial={{ width: 0 }}
                                animate={inView ? { width: `${it.proficiency}%` } : {}}
                                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            />
                        </span>
                        <span className="skill-item-val mono">{it.proficiency}%</span>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
}

export default function Skills() {
    return (
        <section className="skills section" id="skills">
            <div className="container">
                <SectionHeading
                    eyebrow="Skills / Proficiency Matrix"
                    title="Capabilities, Quantified"
                    subtitle="Every skill measured and visualized like a live performance metric."
                    align="center"
                />

                <motion.div
                    className="skills-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    {skills.map((s) => (
                        <SkillCard
                            key={s.category}
                            category={s.category}
                            color={s.color}
                            items={s.items}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
