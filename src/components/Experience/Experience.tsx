import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "../../data/portfolio";
import SectionHeading from "../shared/SectionHeading";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import "./Experience.css";

export default function Experience() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.7", "end 0.4"],
    });
    const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    return (
        <section className="experience section" id="experience">
            <div className="container">
                <SectionHeading
                    eyebrow="Experience / Career Timeline"
                    title="A Decade of Data Decisions"
                    subtitle="From intern to senior analyst — every role built a sharper instinct for turning data into direction."
                    align="center"
                />

                <div className="exp-timeline" ref={ref}>
                    {/* animated progress line */}
                    <div className="exp-line-track">
                        <motion.div className="exp-line-fill" style={{ scaleY: lineScale }} />
                    </div>

                    <motion.div
                        className="exp-items"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportOnce}
                    >
                        {experience.map((job, i) => (
                            <motion.div
                                className={`exp-item ${i % 2 === 0 ? "exp-item--left" : "exp-item--right"}`}
                                key={job.role + job.company}
                                variants={staggerItem}
                            >
                                <div className="exp-node" style={{ borderColor: job.color, color: job.color }}>
                                    <span className="exp-node-dot" style={{ background: job.color }} />
                                </div>

                                <motion.div
                                    className="exp-card glass"
                                    variants={fadeUp}
                                    whileHover={{ y: -6 }}
                                    style={{ borderLeftColor: job.color }}
                                >
                                    <div className="exp-card-head">
                                        <div>
                                            <h3 className="exp-role">{job.role}</h3>
                                            <span className="exp-company" style={{ color: job.color }}>
                                                {job.company}
                                            </span>
                                        </div>
                                        <span className="exp-type mono">{job.type}</span>
                                    </div>

                                    <div className="exp-meta">
                                        <span className="exp-meta-item mono">📅 {job.period}</span>
                                        <span className="exp-meta-item mono">📍 {job.location}</span>
                                    </div>

                                    <ul className="exp-resp">
                                        {job.responsibilities.map((r) => (
                                            <li key={r}>
                                                <span className="exp-resp-bullet" style={{ background: job.color }} />
                                                {r}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
