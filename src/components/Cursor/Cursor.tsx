import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./Cursor.css";

/**
 * Custom cursor with a glowing dot + trailing ring.
 * Grows when hovering interactive elements (a, button, [data-cursor]).
 */
export default function Cursor() {
    const [hovering, setHovering] = useState(false);
    const [hidden, setHidden] = useState(false);

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Ring follows with spring lag; dot follows tightly.
    const ringX = useSpring(mouseX, { stiffness: 350, damping: 28, mass: 0.6 });
    const ringY = useSpring(mouseY, { stiffness: 350, damping: 28, mass: 0.6 });

    useEffect(() => {
        // Disable on touch devices
        if (window.matchMedia("(hover: none)").matches) {
            setHidden(true);
            return;
        }

        const move = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const over = (e: MouseEvent) => {
            const t = e.target as HTMLElement;
            if (t.closest("a, button, [data-cursor], input, textarea, .magnetic")) {
                setHovering(true);
            } else {
                setHovering(false);
            }
        };

        const leave = () => setHidden(true);
        const enter = () => setHidden(false);

        window.addEventListener("mousemove", move);
        window.addEventListener("mouseover", over);
        document.addEventListener("mouseleave", leave);
        document.addEventListener("mouseenter", enter);

        return () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseover", over);
            document.removeEventListener("mouseleave", leave);
            document.removeEventListener("mouseenter", enter);
        };
    }, [mouseX, mouseY]);

    if (hidden) return null;

    return (
        <div className="cursor-wrap" aria-hidden>
            {/* Trailing ring */}
            <motion.div
                className="cursor-ring"
                style={{ x: ringX, y: ringY }}
                animate={{
                    scale: hovering ? 1.8 : 1,
                    opacity: hovering ? 0.9 : 0.5,
                    borderColor: hovering ? "#14F195" : "#00E5FF",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
            {/* Center dot */}
            <motion.div
                className="cursor-dot"
                style={{ x: mouseX, y: mouseY }}
                animate={{ scale: hovering ? 0.4 : 1 }}
            />
        </div>
    );
}
