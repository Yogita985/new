import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import "./MagneticButton.css";

interface MagneticButtonProps {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "ghost";
    className?: string;
    strength?: number;
}

/**
 * Magnetic button that subtly follows the cursor and snaps back.
 */
export default function MagneticButton({
    children,
    href,
    onClick,
    variant = "primary",
    className = "",
    strength = 0.4,
}: MagneticButtonProps) {
    const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 200, damping: 15 });
    const sy = useSpring(y, { stiffness: 200, damping: 15 });

    const handleMove = (e: React.MouseEvent) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        x.set(relX * strength);
        y.set(relY * strength);
    };

    const handleLeave = () => {
        x.set(0);
        y.set(0);
    };

    const classes = `magnetic btn btn-${variant} ${className}`;

    const content = (
        <>
            <span className="magnetic-shine" />
            <span className="magnetic-label">{children}</span>
        </>
    );

    if (href) {
        return (
            <motion.a
                ref={ref as React.RefObject<HTMLAnchorElement>}
                href={href}
                className={classes}
                style={{ x: sx, y: sy }}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                whileTap={{ scale: 0.94 }}
            >
                {content}
            </motion.a>
        );
    }

    return (
        <motion.button
            ref={ref as React.RefObject<HTMLButtonElement>}
            onClick={onClick}
            className={classes}
            style={{ x: sx, y: sy }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            whileTap={{ scale: 0.94 }}
        >
            {content}
        </motion.button>
    );
}
