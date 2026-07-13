import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../../data/portfolio";
import SectionHeading from "../shared/SectionHeading";
import { staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import "./Projects.css";

export default function Projects() {
    const [active, setActive] = useState<number | null>(null);
    const activeProject = active !== null ? projects[active] : null;

    return (
        <section className="projects section" id="projects">
            <div className="container">
                <SectionHeading
                    eyebrow="Projects / Analytics Workbench"
                    title="Data Projects, Like Desktop Apps"
                    subtitle="Each project is a self-contained analytics window — problem, data, method, and measurable impact."
                    align="center"
                />

                <motion.div
                    className="projects-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    {projects.map((p, i) => (
                        <motion.button
                            key={p.title}
                            className="project-window glass"
                            variants={staggerItem}
                            whileHover={{ y: -8, scale: 1.01 }}
                            transition={{ type: "spring", stiffness: 300, damping: 22 }}
                            onClick={() => setActive(i)}
                        >
                            {/* title bar */}
                            <div className="project-titlebar" style={{ background: p.gradient }}>
                                <div className="project-traffic">
                                    <span className="project-traffic-dot project-traffic-dot--red" />
                                    <span className="project-traffic-dot project-traffic-dot--yellow" />
                                    <span className="project-traffic-dot project-traffic-dot--green" />
                                </div>
                                <span className="project-titlebar-name mono">{p.title}</span>
                                <span className="project-titlebar-tag mono">{p.tag}</span>
                            </div>

                            {/* body */}
                            <div className="project-body">
                                <p className="project-problem">{p.problem}</p>

                                <div className="project-row">
                                    <span className="project-row-label mono">DATASET</span>
                                    <span className="project-row-value">{p.dataset}</span>
                                </div>

                                <div className="project-tools">
                                    {p.tools.map((t) => (
                                        <span className="project-tool-chip mono" key={t}>
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="project-results" style={{ background: p.gradient }}>
                                    <span className="project-results-label mono">RESULTS</span>
                                    <span className="project-results-value">{p.results}</span>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </motion.div>
            </div>

            {/* ---- Modal ---- */}
            <AnimatePresence>
                {activeProject && (
                    <motion.div
                        className="project-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActive(null)}
                    >
                        <motion.div
                            className="project-modal glass"
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            transition={{ type: "spring", stiffness: 260, damping: 24 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="project-titlebar project-titlebar--modal" style={{ background: activeProject.gradient }}>
                                <div className="project-traffic">
                                    <span className="project-traffic-dot project-traffic-dot--red" />
                                    <span className="project-traffic-dot project-traffic-dot--yellow" />
                                    <span className="project-traffic-dot project-traffic-dot--green" />
                                </div>
                                <span className="project-titlebar-name mono">{activeProject.title}</span>
                                <button className="project-close" onClick={() => setActive(null)} aria-label="Close">
                                    ✕
                                </button>
                            </div>

                            <div className="project-modal-body">
                                <span className="project-modal-tag mono">{activeProject.tag}</span>

                                <div className="project-modal-section">
                                    <h4 className="project-modal-h mono">PROBLEM</h4>
                                    <p>{activeProject.problem}</p>
                                </div>
                                <div className="project-modal-section">
                                    <h4 className="project-modal-h mono">DATASET</h4>
                                    <p>{activeProject.dataset}</p>
                                </div>
                                <div className="project-modal-section">
                                    <h4 className="project-modal-h mono">TOOLS</h4>
                                    <div className="project-tools">
                                        {activeProject.tools.map((t) => (
                                            <span className="project-tool-chip mono" key={t}>
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="project-modal-section">
                                    <h4 className="project-modal-h mono">DATA CLEANING</h4>
                                    <p>{activeProject.cleaning}</p>
                                </div>
                                <div className="project-modal-section">
                                    <h4 className="project-modal-h mono">VISUALIZATION</h4>
                                    <p>{activeProject.visualization}</p>
                                </div>
                                <div className="project-modal-section">
                                    <h4 className="project-modal-h mono">INSIGHTS</h4>
                                    <p>{activeProject.insights}</p>
                                </div>
                                <div className="project-modal-section">
                                    <h4 className="project-modal-h mono">IMPACT</h4>
                                    <p>{activeProject.impact}</p>
                                </div>

                                <div className="project-modal-results" style={{ background: activeProject.gradient }}>
                                    <span className="project-results-label mono">RESULTS</span>
                                    <span className="project-results-value">{activeProject.results}</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
