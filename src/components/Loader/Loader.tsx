import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Loader.css";

const bootLines = [
    "Initializing analytics engine...",
    "Loading datasets...",
    "Calibrating KPIs...",
    "Rendering dashboards...",
    "Welcome, Analyst.",
];

export default function Loader({ onComplete }: { onComplete?: () => void }) {
    const [progress, setProgress] = useState(0);
    const [lineIndex, setLineIndex] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((p) => {
                const next = Math.min(p + Math.random() * 9 + 3, 100);
                return next;
            });
        }, 120);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const idx = Math.min(Math.floor(progress / (100 / bootLines.length)), bootLines.length - 1);
        setLineIndex(idx);
    }, [progress]);

    useEffect(() => {
        if (progress >= 100) {
            const t = setTimeout(() => {
                setDone(true);
                onComplete?.();
            }, 500);
            return () => clearTimeout(t);
        }
    }, [progress, onComplete]);

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    className="loader"
                    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="loader-grid" />
                    <div className="loader-content">
                        <motion.div
                            className="loader-logo"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="loader-bracket">{"<"}</span>
                            <span className="loader-name">DD</span>
                            <span className="loader-bracket">{"/>"}</span>
                        </motion.div>
                        <p className="loader-tag">DATA ANALYTICS PLATFORM</p>

                        <div className="loader-bar-wrap">
                            <div className="loader-bar">
                                <motion.div
                                    className="loader-bar-fill"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <span className="loader-percent mono">{Math.round(progress)}%</span>
                        </div>

                        <div className="loader-line mono">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={lineIndex}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {bootLines[lineIndex]}
                                </motion.span>
                            </AnimatePresence>
                            <span className="loader-cursor">▋</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
