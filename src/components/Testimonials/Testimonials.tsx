import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { testimonials } from "../../data/portfolio";
import SectionHeading from "../shared/SectionHeading";

export default function Testimonials() {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [paused, setPaused] = useState(false);

    const go = useCallback((dir: number) => {
        setDirection(dir);
        setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
    }, []);

    useEffect(() => {
        if (paused) return;
        const timer = setInterval(() => go(1), 6000);
        return () => clearInterval(timer);
    }, [paused, go]);

    const active = testimonials[index];

    return (
        <section className="testimonials" id="testimonials">
            <div className="container">
                <SectionHeading
                    eyebrow="Client Voices"
                    title="What Collaborators Say"
                    subtitle="Real feedback from leaders who trusted data to drive their decisions."
                />
                <div
                    className="testimonials-stage"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    <div className="testimonials-track">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={index}
                                className="testimonial-card"
                                style={{ "--t-color": active.color } as React.CSSProperties}
                                custom={direction}
                                initial={{ opacity: 0, x: direction * 60, filter: "blur(8px)" }}
                                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, x: direction * -60, filter: "blur(8px)" }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="testimonial-glow" />
                                <FaQuoteLeft className="testimonial-quote-mark" />
                                <p className="testimonial-quote">{active.quote}</p>
                                <div className="testimonial-author">
                                    <div className="testimonial-avatar">
                                        {active.name.charAt(0)}
                                    </div>
                                    <div className="testimonial-author-info">
                                        <div className="testimonial-name">{active.name}</div>
                                        <div className="testimonial-role">{active.role}</div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="testimonials-controls">
                        <button
                            className="testimonial-nav"
                            onClick={() => go(-1)}
                            aria-label="Previous testimonial"
                        >
                            <FaChevronLeft />
                        </button>
                        <div className="testimonials-dots">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    className={`testimonial-dot${i === index ? " active" : ""}`}
                                    onClick={() => {
                                        setDirection(i > index ? 1 : -1);
                                        setIndex(i);
                                    }}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                />
                            ))}
                        </div>
                        <button
                            className="testimonial-nav"
                            onClick={() => go(1)}
                            aria-label="Next testimonial"
                        >
                            <FaChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
