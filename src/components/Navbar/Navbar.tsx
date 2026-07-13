import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { navLinks, profile } from "../../data/portfolio";
import "./Navbar.css";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("#home");

    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);

        // active section detection
        const sections = navLinks.map((l) => document.querySelector(l.href));
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(`#${e.target.id}`);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        sections.forEach((s) => s && observer.observe(s));

        return () => {
            window.removeEventListener("scroll", onScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <>
            {/* scroll progress bar */}
            <motion.div className="scroll-progress" style={{ scaleX: progress }} />

            <motion.nav
                className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
                <div className="navbar-inner">
                    <a href="#home" className="navbar-logo">
                        <span className="navbar-logo-mark">DD</span>
                        <span className="navbar-logo-text">
                            Dhruvin<span className="gradient-text">Dave</span>
                        </span>
                    </a>

                    <ul className="navbar-links">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className={`navbar-link ${active === link.href ? "navbar-link--active" : ""}`}
                                >
                                    {link.label}
                                    {active === link.href && (
                                        <motion.span
                                            layoutId="nav-active"
                                            className="navbar-link-bg"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a href="#contact" className="navbar-cta">
                        Let's Talk
                    </a>

                    <button
                        className="navbar-burger"
                        onClick={() => setOpen((o) => !o)}
                        aria-label="Toggle menu"
                    >
                        {open ? <HiX /> : <HiMenuAlt4 />}
                    </button>
                </div>
            </motion.nav>

            {/* mobile menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", stiffness: 260, damping: 30 }}
                    >
                        <ul>
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.href}
                                    initial={{ opacity: 0, x: 40 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.08 * i + 0.1 }}
                                >
                                    <a href={link.href} onClick={() => setOpen(false)}>
                                        {link.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                        <a href={`mailto:${profile.email}`} className="mobile-email" onClick={() => setOpen(false)}>
                            {profile.email}
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
