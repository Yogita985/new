import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaCheckCircle,
    FaLinkedin,
    FaGithub,
} from "react-icons/fa";
import { profile } from "../../data/portfolio";
import { staggerContainer, staggerItem, fadeUp } from "../../animations/variants";
import SectionHeading from "../shared/SectionHeading";
import MagneticButton from "../shared/MagneticButton";

interface FormState {
    name: string;
    email: string;
    message: string;
}

// Stylized world map coordinates (percentage-based on the SVG viewBox)
const GURGAON = { x: 68, y: 42 };
const CITIES = [
    { name: "New York", x: 24, y: 38 },
    { name: "London", x: 47, y: 32 },
    { name: "Singapore", x: 76, y: 56 },
    { name: "Sydney", x: 86, y: 72 },
    { name: "Dubai", x: 60, y: 45 },
];

function WorldMap() {
    return (
        <div className="contact-map">
            <svg
                className="contact-map-svg"
                viewBox="0 0 100 60"
                preserveAspectRatio="xMidYMid meet"
            >
                {/* dotted grid background */}
                <defs>
                    <pattern id="dot-grid" x="0" y="0" width="2.5" height="2.5" patternUnits="userSpaceOnUse">
                        <circle cx="1.25" cy="1.25" r="0.18" fill="rgba(255,255,255,0.08)" />
                    </pattern>
                    <radialGradient id="map-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(0,229,255,0.06)" />
                        <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                </defs>
                <rect width="100" height="60" fill="url(#dot-grid)" />
                <rect width="100" height="60" fill="url(#map-glow)" />

                {/* connection arcs */}
                {CITIES.map((city, i) => {
                    const midX = (GURGAON.x + city.x) / 2;
                    const midY = Math.min(GURGAON.y, city.y) - 8;
                    return (
                        <g key={city.name}>
                            <path
                                d={`M ${GURGAON.x} ${GURGAON.y} Q ${midX} ${midY} ${city.x} ${city.y}`}
                                fill="none"
                                stroke="rgba(0,229,255,0.25)"
                                strokeWidth="0.2"
                                strokeDasharray="0.6 0.4"
                            />
                            <motion.circle
                                r="0.4"
                                fill="#00e5ff"
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    offsetDistance: ["0%", "100%"],
                                }}
                                transition={{
                                    duration: 2.5,
                                    delay: i * 0.5,
                                    repeat: Infinity,
                                    repeatDelay: 1.5,
                                }}
                                style={{
                                    offsetPath: `path("M ${GURGAON.x} ${GURGAON.y} Q ${midX} ${midY} ${city.x} ${city.y}")`,
                                }}
                            />
                            <circle cx={city.x} cy={city.y} r="0.5" fill="rgba(255,255,255,0.4)" />
                            <text
                                x={city.x}
                                y={city.y - 1.5}
                                textAnchor="middle"
                                fontSize="1.1"
                                fill="rgba(255,255,255,0.35)"
                                fontFamily="var(--font-mono)"
                            >
                                {city.name}
                            </text>
                        </g>
                    );
                })}

                {/* Gurgaon marker */}
                <motion.circle
                    cx={GURGAON.x}
                    cy={GURGAON.y}
                    r="1.2"
                    fill="none"
                    stroke="#00e5ff"
                    strokeWidth="0.2"
                    initial={{ scale: 0.5, opacity: 0.8 }}
                    animate={{ scale: [0.5, 2.5], opacity: [0.8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    style={{ transformOrigin: `${GURGAON.x}px ${GURGAON.y}px` }}
                />
                <circle cx={GURGAON.x} cy={GURGAON.y} r="0.7" fill="#00e5ff" />
                <circle cx={GURGAON.x} cy={GURGAON.y} r="1.5" fill="none" stroke="rgba(0,229,255,0.4)" strokeWidth="0.15" />
                <text
                    x={GURGAON.x}
                    y={GURGAON.y + 3.5}
                    textAnchor="middle"
                    fontSize="1.3"
                    fill="#00e5ff"
                    fontFamily="var(--font-mono)"
                    fontWeight="700"
                >
                    GURGAON
                </text>
            </svg>
        </div>
    );
}

export default function Contact() {
    const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => {
            setSent(false);
            setForm({ name: "", email: "", message: "" });
        }, 3500);
    };

    const contactItems = [
        { icon: <FaEnvelope />, label: "Email", value: profile.email, href: `mailto:${profile.email}`, color: "#00E5FF" },
        { icon: <FaPhoneAlt />, label: "Phone", value: profile.phone, href: `tel:${profile.phone}`, color: "#14F195" },
        { icon: <FaMapMarkerAlt />, label: "Location", value: profile.location, href: "#", color: "#7B61FF" },
    ];

    const socials = [
        { icon: <FaLinkedin />, label: "LinkedIn", href: `https://${profile.linkedin}`, color: "#00E5FF" },
        { icon: <FaGithub />, label: "GitHub", href: `https://${profile.github}`, color: "#14F195" },
    ];

    return (
        <section className="contact" id="contact">
            <div className="container">
                <SectionHeading
                    eyebrow="Get In Touch"
                    title="Let's Build Something"
                    subtitle="Have a data challenge or an opportunity in mind? The dashboard is always open."
                />
                <div className="contact-layout">
                    {/* ---------- Left: Info + Map ---------- */}
                    <motion.div
                        className="contact-left"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                    >
                        <motion.div variants={staggerItem} className="contact-info-grid">
                            {contactItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="contact-info-card"
                                    style={{ "--ci-color": item.color } as React.CSSProperties}
                                >
                                    <div className="contact-info-icon">{item.icon}</div>
                                    <div className="contact-info-text">
                                        <span className="contact-info-label">{item.label}</span>
                                        <span className="contact-info-value">{item.value}</span>
                                    </div>
                                </a>
                            ))}
                        </motion.div>

                        <motion.div variants={staggerItem} className="contact-socials">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-social"
                                    style={{ "--cs-color": s.color } as React.CSSProperties}
                                    aria-label={s.label}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </motion.div>

                        <motion.div variants={staggerItem}>
                            <WorldMap />
                        </motion.div>
                    </motion.div>

                    {/* ---------- Right: Form ---------- */}
                    <motion.form
                        className="contact-form"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        onSubmit={handleSubmit}
                    >
                        <div className="contact-form-glow" />
                        <div className="contact-form-header">
                            <span className="contact-form-dot" />
                            <span className="contact-form-dot" />
                            <span className="contact-form-dot" />
                            <span className="contact-form-title">new_message.txt</span>
                        </div>
                        <div className="contact-form-body">
                            <div className="form-field">
                                <label htmlFor="cf-name">Name</label>
                                <input
                                    id="cf-name"
                                    type="text"
                                    required
                                    placeholder="Your name"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="cf-email">Email</label>
                                <input
                                    id="cf-email"
                                    type="email"
                                    required
                                    placeholder="you@company.com"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="cf-message">Message</label>
                                <textarea
                                    id="cf-message"
                                    required
                                    rows={5}
                                    placeholder="Tell me about your data challenge..."
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                />
                            </div>
                            <MagneticButton variant="primary" className="contact-submit-btn">
                                {sent ? (
                                    <>
                                        <FaCheckCircle /> Message Sent
                                    </>
                                ) : (
                                    <>
                                        <FaPaperPlane /> Send Message
                                    </>
                                )}
                            </MagneticButton>
                            <AnimatePresence>
                                {sent && (
                                    <motion.div
                                        className="contact-success"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <FaCheckCircle /> Thanks! I'll get back to you within 24 hours.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
