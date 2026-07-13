import { motion } from "framer-motion";
import { tools } from "../../data/portfolio";
import { getIcon } from "../../utils/icons";
import SectionHeading from "../shared/SectionHeading";
import { staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import "./Tools.css";

export default function Tools() {
    return (
        <section className="tools section" id="tools">
            <div className="container">
                <SectionHeading
                    eyebrow="Tools / Tech Stack"
                    title="The Analytics Toolkit"
                    subtitle="A curated stack for collecting, cleaning, modeling, and visualizing data at scale."
                    align="center"
                />

                <motion.div
                    className="tools-bento"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    {tools.map((tool, i) => {
                        const Icon = getIcon(tool.icon);
                        // make a few tiles larger for bento variety
                        const big = i === 0 || i === 3 || i === 6;
                        return (
                            <motion.div
                                key={tool.name}
                                className={`tool-tile glass ${big ? "tool-tile--big" : ""}`}
                                variants={staggerItem}
                                whileHover={{ y: -6, scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <div className="tool-tile-glow" style={{ background: tool.color }} />
                                <span className="tool-tile-index mono" style={{ color: tool.color }}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>

                                <div className="tool-tile-icon" style={{ color: tool.color }}>
                                    <Icon />
                                </div>

                                <div className="tool-tile-meta">
                                    <span className="tool-tile-name">{tool.name}</span>
                                    <span className="tool-tile-category mono" style={{ color: tool.color }}>
                                        {tool.category}
                                    </span>
                                </div>

                                {big && <span className="tool-tile-desc">{tool.desc}</span>}

                                <span className="tool-tile-dot" style={{ background: tool.color }} />
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
