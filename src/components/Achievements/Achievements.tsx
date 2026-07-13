import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { achievements } from "../../data/portfolio";
import { useCountUp } from "../../hooks/useCountUp";
import { staggerContainer, staggerItem } from "../../animations/variants";
import SectionHeading from "../shared/SectionHeading";

function AchievementCard({
    achievement,
}: {
    achievement: (typeof achievements)[number];
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const count = useCountUp(achievement.value, 2200, inView);

    return (
        <motion.div
            ref={ref}
            variants={staggerItem}
            className="ach-card"
            style={{ "--ach-color": achievement.color } as React.CSSProperties}
        >
            <div className="ach-card-glow" />
            <div className="ach-sparkline">
                <svg viewBox="0 0 100 30" preserveAspectRatio="none">
                    <polyline
                        points="0,25 15,20 30,22 45,12 60,15 75,6 100,2"
                        fill="none"
                        stroke={achievement.color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
            <div className="ach-value-row">
                <span className="ach-value">{count}</span>
                <span className="ach-suffix">{achievement.suffix}</span>
            </div>
            <div className="ach-label">{achievement.label}</div>
            <div className="ach-bar">
                <motion.div
                    className="ach-bar-fill"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${achievement.value}%` } : {}}
                    transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                />
            </div>
        </motion.div>
    );
}

export default function Achievements() {
    return (
        <section className="achievements" id="achievements">
            <div className="container">
                <SectionHeading
                    eyebrow="Impact Metrics"
                    title="By The Numbers"
                    subtitle="Quantified results that reflect a career built on precision, scale, and measurable business impact."
                />
                <motion.div
                    className="ach-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                >
                    {achievements.map((a) => (
                        <AchievementCard key={a.label} achievement={a} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
