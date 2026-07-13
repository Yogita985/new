import { motion } from "framer-motion";
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Bar,
    BarChart,
    XAxis,
    Cell,
    PieChart,
    Pie,
    ResponsiveContainer,
} from "recharts";
import { profile, skills, languages, liveStats } from "../../data/portfolio";
import SectionHeading from "../shared/SectionHeading";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import "./About.css";

// Aggregate average proficiency per skill category for the radar chart
const radarData = skills.map((s) => {
    const avg = Math.round(s.items.reduce((a, b) => a + b.proficiency, 0) / s.items.length);
    return { category: s.category, value: avg, color: s.color };
});

// Bar chart of all individual skills
const barData = skills.flatMap((s) => s.items.map((it) => ({ name: it.name, value: it.proficiency, color: s.color })));

// Donut data — top-level live stats snapshot
const donutData = liveStats.slice(0, 4).map((s) => ({
    name: s.label,
    value: s.value,
    color: s.color,
}));

const profileRows = [
    { label: "Location", value: profile.location },
    { label: "Role", value: profile.title },
    { label: "Experience", value: "9+ Years" },
    { label: "Languages", value: languages.join(" · ") },
];

export default function About() {
    return (
        <section className="about section" id="about">
            <div className="container">
                <SectionHeading
                    eyebrow="About / Command Center"
                    title="The Analyst Behind the Dashboards"
                    subtitle="A data professional who turns messy datasets into clear, decision-ready stories."
                    align="left"
                />

                <div className="about-grid">
                    {/* ---- LEFT: bio + profile rows ---- */}
                    <motion.div
                        className="about-bio glass"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportOnce}
                    >
                        <motion.div className="about-bio-head" variants={fadeUp}>
                            <span className="about-bio-tag mono">PROFILE.DAT</span>
                            <span className="about-bio-status">
                                <span className="about-bio-dot" /> ONLINE
                            </span>
                        </motion.div>

                        <motion.p className="about-bio-text" variants={fadeUp}>
                            {profile.summary}
                        </motion.p>

                        <motion.div className="about-rows" variants={staggerContainer}>
                            {profileRows.map((row) => (
                                <motion.div className="about-row" key={row.label} variants={staggerItem}>
                                    <span className="about-row-label mono">{row.label}</span>
                                    <span className="about-row-value">{row.value}</span>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div className="about-links" variants={fadeUp}>
                            <a className="about-link" href={`mailto:${profile.email}`}>
                                {profile.email}
                            </a>
                            <a className="about-link" href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer">
                                {profile.linkedin}
                            </a>
                            <a className="about-link" href={`https://${profile.github}`} target="_blank" rel="noreferrer">
                                {profile.github}
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* ---- RIGHT: command center charts ---- */}
                    <motion.div
                        className="about-charts"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportOnce}
                    >
                        {/* Radar */}
                        <motion.div className="about-chart-card glass" variants={staggerItem}>
                            <div className="about-chart-head">
                                <span className="about-chart-title mono">SKILL RADAR</span>
                                <span className="about-chart-sub mono">proficiency by domain</span>
                            </div>
                            <div className="about-chart-body">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart data={radarData} outerRadius="72%">
                                        <PolarGrid stroke="rgba(255,255,255,0.12)" />
                                        <PolarAngleAxis
                                            dataKey="category"
                                            tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }}
                                        />
                                        <PolarRadiusAxis
                                            domain={[0, 100]}
                                            tick={{ fill: "rgba(160,174,192,0.5)", fontSize: 9 }}
                                            axisLine={false}
                                        />
                                        <Radar
                                            dataKey="value"
                                            stroke="#00e5ff"
                                            strokeWidth={2}
                                            fill="#00e5ff"
                                            fillOpacity={0.25}
                                            isAnimationActive
                                            animationDuration={1400}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* Bar */}
                        <motion.div className="about-chart-card glass" variants={staggerItem}>
                            <div className="about-chart-head">
                                <span className="about-chart-title mono">PROFICIENCY</span>
                                <span className="about-chart-sub mono">per skill (%)</span>
                            </div>
                            <div className="about-chart-body">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={barData} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
                                        <XAxis
                                            dataKey="name"
                                            tick={{ fill: "#a0aec0", fontSize: 9, fontFamily: "JetBrains Mono" }}
                                            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                                            tickLine={false}
                                            interval={0}
                                            angle={-35}
                                            textAnchor="end"
                                            height={50}
                                        />
                                        <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={1400}>
                                            {barData.map((d, i) => (
                                                <Cell key={i} fill={d.color} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* Donut */}
                        <motion.div className="about-chart-card glass about-chart-card--donut" variants={staggerItem}>
                            <div className="about-chart-head">
                                <span className="about-chart-title mono">KPI MIX</span>
                                <span className="about-chart-sub mono">live snapshot</span>
                            </div>
                            <div className="about-chart-body">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={donutData}
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius="55%"
                                            outerRadius="80%"
                                            paddingAngle={3}
                                            stroke="none"
                                            isAnimationActive
                                            animationDuration={1400}
                                        >
                                            {donutData.map((d, i) => (
                                                <Cell key={i} fill={d.color} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="about-donut-legend">
                                    {donutData.map((d) => (
                                        <div className="about-legend-item" key={d.name}>
                                            <span className="about-legend-dot" style={{ background: d.color }} />
                                            <span className="about-legend-label">{d.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
