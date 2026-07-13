import { useRef } from "react";
import { motion } from "framer-motion";
import { FaAward, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { certifications } from "../../data/portfolio";
import { staggerContainer, staggerItem } from "../../animations/variants";
import SectionHeading from "../shared/SectionHeading";

function CertificateCard({
    cert,
    index,
}: {
    cert: (typeof certifications)[number];
    index: number;
}) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMove = (e: React.MouseEvent) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    };

    const handleLeave = () => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
    };

    return (
        <motion.div
            ref={ref}
            variants={staggerItem}
            className="cert-card"
            style={{ "--cert-color": cert.color } as React.CSSProperties}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
        >
            <div className="cert-card-glow" />
            <div className="cert-card-inner">
                <div className="cert-seal">
                    <FaAward />
                    <span className="cert-seal-ring" />
                </div>
                <div className="cert-verified">
                    <FaCheckCircle />
                    <span>VERIFIED</span>
                </div>
                <div className="cert-year-stamp">{cert.year}</div>
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">
                    <FaShieldAlt className="cert-issuer-icon" />
                    <span>{cert.issuer}</span>
                </div>
                <div className="cert-ribbon">
                    <span className="cert-ribbon-text">CREDENTIAL #{String(index + 1).padStart(3, "0")}</span>
                </div>
            </div>
        </motion.div>
    );
}

export default function Certificates() {
    return (
        <section className="certificates" id="certificates">
            <div className="container">
                <SectionHeading
                    eyebrow="Credentials"
                    title="Certified & Verified"
                    subtitle="Industry-recognized certifications that validate expertise across the data analytics stack."
                />
                <motion.div
                    className="cert-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                >
                    {certifications.map((cert, i) => (
                        <CertificateCard key={cert.title} cert={cert} index={i} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
