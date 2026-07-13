import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { caseStudies } from "../../data/portfolio";
import SectionHeading from "../shared/SectionHeading";
import { staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import "./CaseStudies.css";

export default function CaseStudies() {
    const [active, setActive] = useState(0);
    const study = caseStudies[active];

    const steps = [
        { key: "challenge", label: "Challenge" },
        { key: "approach", label: "Approach" },
        { key: "cleaning", label: "Data Cleaning" },
        { key: "eda", label: "EDA" },
        { key: "dashboard", label: "Dashboard" },
        { key: "insights", label: "Insights" },
        { key: "recommendation", label: "Recommendation" },
    ] as const;

    return (
        <section className="case-studies section" id="case-studies">
            <div className="container">
                <SectionHeading
                    eyebrow="Case Studies / Deep Dives"
                    title="End-to-End Analytical Stories"
                    subtitle="From raw data to boardroom recommendation — the full analytical journey."
                    align="center"
                />

                <div className="cs-layout">
                    {/* ---- Tabs ---- */}
                    <motion.div
                        className="cs-tabs"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportOnce}
                    >
                        {caseStudies.map((s, i) => (
                            <motion.button
                                key={s.title}
                                className={`cs-tab ${i === active ? "cs-tab--active" : ""}`}
                                variants={staggerItem}
                                onClick={() => setActive(i)}
                                style={i === active ? { borderColor: s.color, color: s.color } : {}}
                            >
                                <span className="cs-tab-index mono">0{i + 1}</span>
                                <span className="cs-tab-title">{s.title}</span>
                                <span className="cs-tab-bar" style={{ background: s.color }} />
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* ---- Panel ---- */}
                    <div className="cs-panel-wrap">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                className="cs-panel glass"
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -30 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="cs-panel-glow" style={{ background: study.color }} />
                                <div className="cs-panel-head">
                                    <span className="cs-panel-badge mono" style={{ color: study.color, borderColor: `${study.color}55` }}>
                                        CASE 0{active + 1}
                                    </span>
                                    <h3 className="cs-panel-title">{study.title}</h3>
                                </div>

                                <div className="cs-steps">
                                    {steps.map((step, idx) => (
                                        <motion.div
                                            className="cs-step"
                                            key={step.key}
                                            initial={{ opacity: 0, y: 16 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1 + idx * 0.08, duration: 0.4 }}
                                        >
                                            <div className="cs-step-head">
                                                <span className="cs-step-num mono" style={{ color: study.color }}>
                                                    {String(idx + 1).padStart(2, "0")}
                                                </span>
                                                <span className="cs-step-label mono">{step.label}</span>
                                            </div>
                                            <p className="cs-step-text">{study[step.key]}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
