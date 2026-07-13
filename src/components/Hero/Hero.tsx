import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { FiDownload, FiMail, FiBarChart2, FiArrowDown } from "react-icons/fi";
import { heroWidgets, profile } from "../../data/portfolio";
import { getIcon } from "../../utils/icons";
import MagneticButton from "../shared/MagneticButton";
import "./Hero.css";

const TITLES = ["Senior Data Analyst", "Data Storyteller", "Dashboard Architect", "Insight Strategist"];

// Positions for floating widgets around the holographic card (in %)
const WIDGET_POSITIONS = [
    { top: "4%", left: "-12%" },
    { top: "2%", left: "78%" },
    { top: "30%", left: "-22%" },
    { top: "32%", left: "92%" },
    { top: "60%", left: "-16%" },
    { top: "62%", left: "88%" },
    { top: "88%", left: "0%" },
    { top: "90%", left: "70%" },
];

function useTypewriter(words: string[], typeSpeed = 90, deleteSpeed = 45, pause = 1600) {
    const [text, setText] = useState("");
    const [wordIndex, setWordIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = words[wordIndex % words.length];
        let timeout: ReturnType<typeof setTimeout>;

        if (!deleting && text === current) {
            timeout = setTimeout(() => setDeleting(true), pause);
        } else if (deleting && text === "") {
            setDeleting(false);
            setWordIndex((i) => i + 1);
        } else {
            timeout = setTimeout(
                () => {
                    setText((prev) =>
                        deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
                    );
                },
                deleting ? deleteSpeed : typeSpeed
            );
        }
        return () => clearTimeout(timeout);
    }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

    return text;
}

export default function Hero() {
    const typed = useTypewriter(TITLES);

    // mouse parallax for the holographic card
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 20 });
    const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 20 });

    const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const handleLeave = () => {
        mx.set(0);
        my.set(0);
    };

    return (
        <section id="home" className="hero">
            <div className="container hero-inner">
                {/* LEFT */}
                <motion.div
                    className="hero-left"
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }}
                >
                    <motion.div className="hero-badge" variants={heroItem}>
                        <span className="hero-badge-dot" />
                        Available for analytics roles
                    </motion.div>

                    <motion.h1 className="hero-name" variants={heroItem}>
                        {profile.name.split(" ").map((word, i) => (
                            <span key={i} className="hero-name-word">
                                {word}
                            </span>
                        ))}
                    </motion.h1>

                    <motion.div className="hero-typed" variants={heroItem}>
                        <span className="hero-typed-prefix">I'm a </span>
                        <span className="hero-typed-text gradient-text">{typed}</span>
                        <span className="hero-typed-cursor">▋</span>
                    </motion.div>

                    <motion.p className="hero-summary" variants={heroItem}>
                        Transforming raw data into strategic decisions through dashboards, automation, and
                        data-driven storytelling — built on SQL, Python, Power BI & statistical analysis.
                    </motion.p>

                    <motion.div className="hero-actions" variants={heroItem}>
                        <MagneticButton href="#contact" variant="primary">
                            <FiMail /> Contact Me
                        </MagneticButton>
                        <MagneticButton href="#dashboard" variant="ghost">
                            <FiBarChart2 /> View Dashboard
                        </MagneticButton>
                        <MagneticButton href="#" variant="ghost">
                            <FiDownload /> Resume
                        </MagneticButton>
                    </motion.div>

                    <motion.div className="hero-meta" variants={heroItem}>
                        <div className="hero-meta-item">
                            <span className="hero-meta-label">Location</span>
                            <span className="hero-meta-value">{profile.location}</span>
                        </div>
                        <div className="hero-meta-divider" />
                        <div className="hero-meta-item">
                            <span className="hero-meta-label">Experience</span>
                            <span className="hero-meta-value">9+ Years</span>
                        </div>
                        <div className="hero-meta-divider" />
                        <div className="hero-meta-item">
                            <span className="hero-meta-label">Focus</span>
                            <span className="hero-meta-value">BI & Analytics</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* RIGHT — holographic profile card */}
                <motion.div
                    className="hero-right"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                >
                    <div
                        className="holo-stage"
                        onMouseMove={handleMouse}
                        onMouseLeave={handleLeave}
                    >
                        {/* floating widgets */}
                        {heroWidgets.map((w, i) => {
                            const Icon = getIcon(w.icon);
                            const pos = WIDGET_POSITIONS[i % WIDGET_POSITIONS.length];
                            return (
                                <motion.div
                                    key={w.name}
                                    className="hero-widget"
                                    style={{ top: pos.top, left: pos.left }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.8 + i * 0.12, type: "spring", stiffness: 200, damping: 14 }}
                                >
                                    <motion.div
                                        animate={{ y: [0, -12, 0] }}
                                        transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        <Icon />
                                        <span>{w.name}</span>
                                    </motion.div>
                                </motion.div>
                            );
                        })}

                        {/* the card */}
                        <motion.div
                            className="holo-card"
                            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                        >
                            <div className="holo-glow" />
                            <div className="holo-scan" />
                            <div className="holo-grid" />

                            <div className="holo-avatar">
                                <div className="holo-avatar-ring" />
                                <div className="holo-avatar-ring holo-avatar-ring--2" />
                                <div className="holo-avatar-initials">DD</div>
                                <div className="holo-avatar-status">
                                    <span className="holo-avatar-status-dot" /> ONLINE
                                </div>
                            </div>

                            <div className="holo-info">
                                <h3 className="holo-name">Dhruvin Dave</h3>
                                <p className="holo-role">Senior Data Analyst</p>
                                <div className="holo-id">
                                    <span>ID</span>
                                    <span className="mono">DA-2024-001</span>
                                </div>
                            </div>

                            <div className="holo-stats">
                                <div className="holo-stat">
                                    <span className="holo-stat-value mono">9+</span>
                                    <span className="holo-stat-label">YRS</span>
                                </div>
                                <div className="holo-stat">
                                    <span className="holo-stat-value mono">50+</span>
                                    <span className="holo-stat-label">PROJ</span>
                                </div>
                                <div className="holo-stat">
                                    <span className="holo-stat-value mono">98%</span>
                                    <span className="holo-stat-label">ACC</span>
                                </div>
                            </div>

                            <div className="holo-signal">
                                <span>SIGNAL</span>
                                <div className="holo-signal-bars">
                                    {[0, 1, 2, 3, 4].map((b) => (
                                        <motion.span
                                            key={b}
                                            animate={{ scaleY: [0.3, 1, 0.3] }}
                                            transition={{ duration: 1.2, repeat: Infinity, delay: b * 0.15 }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* floating background graphs */}
            <div className="hero-graphs" aria-hidden>
                <svg className="hero-graph hero-graph--1" viewBox="0 0 300 120" fill="none">
                    <motion.path
                        d="M0 100 L40 70 L80 85 L120 40 L160 55 L200 20 L240 35 L300 10"
                        stroke="#00E5FF"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                    />
                </svg>
                <svg className="hero-graph hero-graph--2" viewBox="0 0 300 120" fill="none">
                    {[20, 45, 30, 70, 55, 90, 60].map((h, i) => (
                        <motion.rect
                            key={i}
                            x={i * 40 + 10}
                            y={120 - h}
                            width="22"
                            height={h}
                            rx="4"
                            fill="#14F195"
                            opacity="0.5"
                            animate={{ height: [h, h * 0.6, h] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
                        />
                    ))}
                </svg>
            </div>

            <motion.a
                href="#about"
                className="hero-scroll"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
            >
                <FiArrowDown /> Scroll to explore
            </motion.a>
        </section>
    );
}

const heroItem: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};
