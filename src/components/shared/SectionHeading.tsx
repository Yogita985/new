import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "../../animations/variants";
import "./SectionHeading.css";

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    subtitle?: string;
    align?: "left" | "center";
}

export default function SectionHeading({
    eyebrow,
    title,
    subtitle,
    align = "left",
}: SectionHeadingProps) {
    return (
        <motion.div
            className={`section-heading section-heading--${align}`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
        >
            <motion.span className="section-eyebrow" variants={fadeUp}>
                {eyebrow}
            </motion.span>
            <motion.h2 className="section-title" variants={fadeUp}>
                {title}
            </motion.h2>
            {subtitle && (
                <motion.p className="section-subtitle" variants={fadeUp}>
                    {subtitle}
                </motion.p>
            )}
        </motion.div>
    );
}
