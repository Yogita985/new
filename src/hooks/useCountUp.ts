import { useEffect, useRef, useState } from "react";

/**
 * Animated count-up hook.
 * Counts from 0 to `end` over `duration` ms when `active` becomes true.
 */
export function useCountUp(end: number, duration = 2000, active = true) {
    const [count, setCount] = useState(0);
    const startedRef = useRef(false);

    useEffect(() => {
        if (!active || startedRef.current) return;
        startedRef.current = true;

        let startTime: number | null = null;
        let frame = 0;

        const step = (timestamp: number) => {
            if (startTime === null) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // easeOutExpo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.round(eased * end));
            if (progress < 1) {
                frame = requestAnimationFrame(step);
            }
        };

        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, [active, end, duration]);

    return count;
}
