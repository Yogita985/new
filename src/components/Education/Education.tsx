import { useRef } from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt, FaTrophy } from "react-icons/fa";
import { education } from "../../data/portfolio";
import { staggerContainer, staggerItem } from "../../animations/variants";
import SectionHeading from "../shared/SectionHeading";

function EducationCard({
    edu,
    index,
}: {
    edu: (typeof education)[number];
    index: number;
}) {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <motion.div
            ref={ref}
            variants={staggerItem}
            className="edu-card"
            style={{ "--edu-color": edu.color } as React.CSSProperties}
        >
            <div className="edu-card-glow" />
            <div className="edu-card-inner">
                <div className="edu-header">
                    <div className="edu-icon">
                        <FaGraduationCap />
                    </div>
                    <div className="edu-year-badge">
                        <FaCalendarAlt />
                        <span>{edu.year}</span>
                    </div>
                </div>
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-field">{edu.field}</div>
                <div className="edu-institution">{edu.institution}</div>
                <div className="edu-location">
                    <FaMapMarkerAlt />
                    <span>{edu.location}</span>
                </div>
                <div className="edu-achievement">
                    <FaTrophy className="edu-achievement-icon" />
                    <span>{edu.achievements}</span>
                </div>
                <div className="edu-index">0{index + 1}</div>
            </div>
        </motion.div>
    );
}

export default function Education() {
    return (
        <section className="education" id="education">
            <div className="container">
                <SectionHeading
                    eyebrow="Academic Foundation"
                    title="Education & Training"
                    subtitle="Formal education and specialized training that built the analytical foundation."
                />
                <motion.div
                    className="edu-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                >
                    {education.map((edu, i) => (
                        <EducationCard key={edu.institution} edu={edu} index={i} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
