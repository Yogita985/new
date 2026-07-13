import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowUp, FaHeart } from "react-icons/fa";
import { profile, navLinks } from "../../data/portfolio";

export default function Footer() {
    const socials = [
        { icon: <FaLinkedin />, href: `https://${profile.linkedin}`, label: "LinkedIn" },
        { icon: <FaGithub />, href: `https://${profile.github}`, label: "GitHub" },
        { icon: <FaEnvelope />, href: `mailto:${profile.email}`, label: "Email" },
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="footer">
            {/* ---------- Animated wave ---------- */}
            <div className="footer-wave">
                <svg
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                    className="footer-wave-svg"
                >
                    <defs>
                        <linearGradient id="wave-grad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.5" />
                            <stop offset="50%" stopColor="#14f195" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#7b61ff" stopOpacity="0.5" />
                        </linearGradient>
                    </defs>
                    <motion.path
                        fill="url(#wave-grad)"
                        initial={{ d: "M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z" }}
                        animate={{
                            d: [
                                "M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z",
                                "M0,60 C240,20 480,100 720,60 C960,20 1200,100 1440,60 L1440,120 L0,120 Z",
                                "M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z",
                            ],
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.path
                        fill="rgba(0,229,255,0.12)"
                        initial={{ d: "M0,70 C240,40 480,100 720,70 C960,40 1200,100 1440,70 L1440,120 L0,120 Z" }}
                        animate={{
                            d: [
                                "M0,70 C240,40 480,100 720,70 C960,40 1200,100 1440,70 L1440,120 L0,120 Z",
                                "M0,70 C240,100 480,40 720,70 C960,100 1200,40 1440,70 L1440,120 L0,120 Z",
                                "M0,70 C240,40 480,100 720,70 C960,40 1200,100 1440,70 L1440,120 L0,120 Z",
                            ],
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />
                </svg>
            </div>

            {/* ---------- Footer content ---------- */}
            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        {/* Brand */}
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <span className="footer-logo-mark">DD</span>
                                <span className="footer-logo-text">{profile.name}</span>
                            </div>
                            <p className="footer-tagline">{profile.title} — turning raw data into decisions.</p>
                            <div className="footer-socials">
                                {socials.map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-social"
                                        aria-label={s.label}
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Nav links */}
                        <div className="footer-nav">
                            <h4 className="footer-heading">Navigate</h4>
                            <ul className="footer-links">
                                {navLinks.map((link) => (
                                    <li key={link.href}>
                                        <a href={link.href} className="footer-link">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className="footer-contact">
                            <h4 className="footer-heading">Reach Out</h4>
                            <a href={`mailto:${profile.email}`} className="footer-contact-item">
                                {profile.email}
                            </a>
                            <a href={`tel:${profile.phone}`} className="footer-contact-item">
                                {profile.phone}
                            </a>
                            <span className="footer-contact-item footer-contact-location">
                                {profile.location}
                            </span>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p className="footer-copyright">
                            © {new Date().getFullYear()} {profile.name}. Crafted with{" "}
                            <FaHeart className="footer-heart" /> and data.
                        </p>
                        <button className="footer-top" onClick={scrollToTop} aria-label="Back to top">
                            <FaArrowUp />
                            <span>Back to top</span>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
