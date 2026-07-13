import { useMemo, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    Line,
    ComposedChart,
    PieChart,
    Pie,
    Cell,
    RadarChart,
    Radar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ReferenceLine,
} from "recharts";
import {
    FaSyncAlt,
    FaDownload,
    FaDatabase,
    FaTable,
    FaStopwatch,
    FaArrowUp,
    FaArrowDown,
} from "react-icons/fa";
import SectionHeading from "../shared/SectionHeading";
import { staggerContainer, staggerItem, viewportOnce } from "../../animations/variants";
import { useCountUp } from "../../hooks/useCountUp";
import "./Dashboard.css";

/* ================================================================
   TYPES
   ================================================================ */
interface TrendPoint {
    m: string;
    revenue: number;
    target: number;
    orders: number;
}
interface RegionPoint {
    name: string;
    value: number;
    color: string;
    revenue: number;
}
interface ChannelPoint {
    name: string;
    value: number;
    target: number;
}
interface RadarPoint {
    dim: string;
    current: number;
    benchmark: number;
}
interface ProductPoint {
    name: string;
    cat: string;
    rev: number;
    spark: number[];
    change: number;
}
interface Kpi {
    label: string;
    value: number;
    prefix: string;
    suffix: string;
    decimals: number;
    delta: number;
    color: string;
    spark: number[];
    goal: number;
}

/* ================================================================
   MOCK DATASETS
   ================================================================ */
const trendData: TrendPoint[] = [
    { m: "Jan", revenue: 420, target: 400, orders: 1340 },
    { m: "Feb", revenue: 480, target: 450, orders: 1510 },
    { m: "Mar", revenue: 390, target: 420, orders: 1220 },
    { m: "Apr", revenue: 610, target: 500, orders: 1980 },
    { m: "May", revenue: 720, target: 550, orders: 2240 },
    { m: "Jun", revenue: 680, target: 600, orders: 2100 },
    { m: "Jul", revenue: 820, target: 650, orders: 2580 },
    { m: "Aug", revenue: 760, target: 700, orders: 2390 },
    { m: "Sep", revenue: 910, target: 750, orders: 2870 },
    { m: "Oct", revenue: 880, target: 800, orders: 2750 },
    { m: "Nov", revenue: 1020, target: 850, orders: 3210 },
    { m: "Dec", revenue: 1180, target: 900, orders: 3720 },
];

const regionData: RegionPoint[] = [
    { name: "APAC", value: 38, color: "#00e5ff", revenue: 3.37 },
    { name: "EMEA", value: 31, color: "#14f195", revenue: 2.75 },
    { name: "Americas", value: 24, color: "#7b61ff", revenue: 2.13 },
    { name: "Other", value: 7, color: "#a0aec0", revenue: 0.62 },
];

const channelData: ChannelPoint[] = [
    { name: "Email", value: 92, target: 80 },
    { name: "Paid", value: 64, target: 70 },
    { name: "Organic", value: 78, target: 75 },
    { name: "Social", value: 41, target: 50 },
    { name: "Direct", value: 58, target: 55 },
];

const radarData: RadarPoint[] = [
    { dim: "Revenue", current: 92, benchmark: 78 },
    { dim: "Growth", current: 85, benchmark: 70 },
    { dim: "Retention", current: 78, benchmark: 82 },
    { dim: "Engage", current: 88, benchmark: 65 },
    { dim: "Convert", current: 72, benchmark: 68 },
    { dim: "NPS", current: 90, benchmark: 80 },
];

const topProducts: ProductPoint[] = [
    { name: "Analytics Pro", cat: "SaaS", rev: 1.84, spark: [30, 35, 32, 40, 38, 45, 50, 48, 55, 60], change: 12.4 },
    { name: "DataPipe Cloud", cat: "Platform", rev: 1.42, spark: [45, 42, 48, 50, 47, 52, 55, 53, 58, 62], change: 8.7 },
    { name: "Insight Hub", cat: "SaaS", rev: 1.18, spark: [40, 38, 42, 45, 43, 41, 44, 46, 48, 50], change: 5.2 },
    { name: "QueryForge", cat: "Tool", rev: 0.94, spark: [35, 33, 30, 32, 28, 25, 27, 24, 22, 20], change: -3.1 },
    { name: "Viz Studio", cat: "SaaS", rev: 0.76, spark: [20, 22, 25, 24, 28, 30, 32, 35, 38, 42], change: 15.8 },
];

const kpis: Kpi[] = [
    { label: "Total Revenue", value: 8.87, prefix: "$", suffix: "M", decimals: 2, delta: 18, color: "#00e5ff", spark: [42, 48, 39, 61, 72, 68, 82, 76, 91, 88, 102, 118], goal: 89 },
    { label: "Active Customers", value: 12.4, prefix: "", suffix: "K", decimals: 1, delta: 9, color: "#14f195", spark: [30, 35, 40, 38, 45, 52, 55, 60, 58, 65, 70, 78], goal: 75 },
    { label: "Avg. Order Value", value: 312, prefix: "$", suffix: "", decimals: 0, delta: 4, color: "#7b61ff", spark: [280, 290, 285, 295, 300, 298, 305, 310, 308, 315, 312, 318], goal: 62 },
    { label: "Conversion Rate", value: 4.8, prefix: "", suffix: "%", decimals: 1, delta: 6, color: "#00e5ff", spark: [3.2, 3.5, 3.4, 3.8, 4.0, 3.9, 4.2, 4.5, 4.3, 4.6, 4.7, 4.8], goal: 80 },
];

const regions = ["All", "APAC", "EMEA", "Americas"];
const periods = ["Monthly", "Quarterly", "YTD"] as const;
type Period = (typeof periods)[number];
type Tab = "overview" | "revenue" | "forecast";

/* ================================================================
   HELPERS
   ================================================================ */
function ChartTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    return (
        <div className="db-tooltip">
            <span className="db-tooltip-label mono">{label}</span>
            {payload.map((p: any) => (
                <span key={p.dataKey} className="db-tooltip-row" style={{ color: p.color || p.fill }}>
                    <span className="db-tooltip-dot" style={{ background: p.color || p.fill }} />
                    {p.name}: <strong>{p.value}</strong>
                </span>
            ))}
        </div>
    );
}

function Sparkline({ data, color, width = 64, height = 22 }: { data: number[]; color: string; width?: number; height?: number }) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const pts = data.map((v, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((v - min) / range) * (height - 3) - 1.5;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const areaPts = `0,${height} ${pts.join(" ")} ${width},${height}`;
    const gid = `spark-${color.replace("#", "")}`;
    return (
        <svg className="db-spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
            <defs>
                <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.35" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>
            <polygon points={areaPts} fill={`url(#${gid})`} />
            <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function GoalRing({ percent, color, active }: { percent: number; color: string; active: boolean }) {
    const r = 13;
    const circ = 2 * Math.PI * r;
    return (
        <svg className="db-goal-ring" width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
            <motion.circle
                cx="16"
                cy="16"
                r={r}
                fill="none"
                stroke={color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circ}
                initial={{ strokeDashoffset: circ }}
                animate={{ strokeDashoffset: active ? circ * (1 - percent / 100) : circ }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.4 }}
                transform="rotate(-90 16 16)"
                style={{ filter: `drop-shadow(0 0 4px ${color})` }}
            />
            <text x="16" y="19" textAnchor="middle" className="db-goal-ring-text mono" fill={color}>
                {percent}
            </text>
        </svg>
    );
}

function KpiCard({ kpi, active }: { kpi: Kpi; active: boolean }) {
    const count = useCountUp(kpi.value, 2000, active);
    const formatted = count.toFixed(kpi.decimals);
    return (
        <motion.div className="db-kpi" key={kpi.label} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <div className="db-kpi-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${kpi.color}22, transparent 70%)` }} />
            <div className="db-kpi-top">
                <span className="db-kpi-label mono">{kpi.label}</span>
                <GoalRing percent={kpi.goal} color={kpi.color} active={active} />
            </div>
            <span className="db-kpi-value" style={{ color: kpi.color }}>
                {kpi.prefix}
                {formatted}
                {kpi.suffix}
            </span>
            <div className="db-kpi-bottom">
                <Sparkline data={kpi.spark} color={kpi.color} />
                <span className="db-kpi-delta mono" style={{ color: kpi.color }}>
                    <FaArrowUp className="db-kpi-arrow" /> {kpi.delta}%
                </span>
            </div>
        </motion.div>
    );
}

/* ================================================================
   MAIN COMPONENT
   ================================================================ */
export default function Dashboard() {
    const [region, setRegion] = useState("All");
    const [period, setPeriod] = useState<Period>("Monthly");
    const [tab, setTab] = useState<Tab>("overview");
    const [activeRegion, setActiveRegion] = useState<string | null>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const inView = useInView(frameRef, { once: true, amount: 0.2 });

    const regionFactor = region === "All" ? 1 : region === "APAC" ? 0.38 : region === "EMEA" ? 0.31 : 0.24;

    /* ---- Filtered trend by region + period ---- */
    const filteredTrend = useMemo(() => {
        const scaled: TrendPoint[] = trendData.map((d) => ({
            m: d.m,
            revenue: Math.round(d.revenue * regionFactor),
            target: Math.round(d.target * regionFactor),
            orders: Math.round(d.orders * regionFactor),
        }));
        if (period === "Monthly") return scaled;
        if (period === "Quarterly") {
            return ["Q1", "Q2", "Q3", "Q4"].map((q, qi) => {
                const slice = scaled.slice(qi * 3, qi * 3 + 3);
                return {
                    m: q,
                    revenue: slice.reduce((s, d) => s + d.revenue, 0),
                    target: slice.reduce((s, d) => s + d.target, 0),
                    orders: slice.reduce((s, d) => s + d.orders, 0),
                };
            });
        }
        // YTD cumulative
        let cR = 0, cT = 0, cO = 0;
        return scaled.map((d) => {
            cR += d.revenue;
            cT += d.target;
            cO += d.orders;
            return { m: d.m, revenue: cR, target: cT, orders: cO };
        });
    }, [regionFactor, period]);

    /* ---- Forecast data (extends 3 months) ---- */
    const forecastData = useMemo(() => {
        const base = filteredTrend.map((d) => ({ m: d.m, actual: d.revenue as number | null, forecast: null as number | null }));
        const last = filteredTrend[filteredTrend.length - 1];
        const recent = filteredTrend.slice(-6);
        const avgGrowth = recent.length > 1 ? (recent[recent.length - 1].revenue - recent[0].revenue) / (recent.length - 1) : 0;
        base[base.length - 1].forecast = last.revenue;
        for (let i = 1; i <= 3; i++) {
            base.push({ m: `+${i}`, actual: null, forecast: Math.round(last.revenue + avgGrowth * i) });
        }
        return base;
    }, [filteredTrend]);

    /* ---- Filtered channels ---- */
    const filteredChannels = useMemo(() => {
        return channelData.map((d) => ({
            ...d,
            value: Math.round(d.value * regionFactor),
            target: Math.round(d.target * regionFactor),
        }));
    }, [regionFactor]);

    const donutTotal = regionData.reduce((s, d) => s + d.value, 0);

    return (
        <section className="dashboard section" id="dashboard">
            <div className="container">
                <SectionHeading
                    eyebrow="Dashboard / Live Showcase"
                    title="An Interactive BI Dashboard"
                    subtitle="A Power BI–style command center built with React, Recharts, and a little imagination. Toggle the slicers, switch tabs, and watch the data respond."
                    align="center"
                />

                <motion.div
                    className="db-frame glass"
                    ref={frameRef}
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                >
                    <div className="db-scanline" />

                    {/* ---- Toolbar ---- */}
                    <div className="db-toolbar">
                        <div className="db-toolbar-left">
                            <span className="db-toolbar-dot db-toolbar-dot--red" />
                            <span className="db-toolbar-dot db-toolbar-dot--yellow" />
                            <span className="db-toolbar-dot db-toolbar-dot--green" />
                            <span className="db-toolbar-title mono">revenue_insights.pbix</span>
                        </div>
                        <div className="db-toolbar-center">
                            {(["overview", "revenue", "forecast"] as Tab[]).map((t) => (
                                <button
                                    key={t}
                                    className={`db-tab mono ${tab === t ? "db-tab--active" : ""}`}
                                    onClick={() => setTab(t)}
                                >
                                    {t === "overview" ? "Overview" : t === "revenue" ? "Revenue" : "Forecast"}
                                </button>
                            ))}
                        </div>
                        <div className="db-toolbar-right">
                            <button className="db-icon-btn" title="Refresh">
                                <FaSyncAlt />
                            </button>
                            <button className="db-icon-btn" title="Export">
                                <FaDownload />
                            </button>
                            <span className="db-toolbar-status mono">
                                <span className="db-toolbar-live" /> LIVE
                            </span>
                            <span className="db-toolbar-time mono">Updated 2m ago</span>
                        </div>
                    </div>

                    {/* ---- Slicers ---- */}
                    <div className="db-slicers">
                        <div className="db-slicer-group">
                            <span className="db-slicer-label mono">REGION</span>
                            {regions.map((s) => (
                                <button
                                    key={s}
                                    className={`db-slicer ${region === s ? "db-slicer--active" : ""}`}
                                    onClick={() => setRegion(s)}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                        <div className="db-slicer-divider" />
                        <div className="db-slicer-group">
                            <span className="db-slicer-label mono">PERIOD</span>
                            {periods.map((p) => (
                                <button
                                    key={p}
                                    className={`db-slicer ${period === p ? "db-slicer--active" : ""}`}
                                    onClick={() => setPeriod(p)}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ---- KPI cards ---- */}
                    <motion.div className="db-kpis" variants={staggerItem}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={region + period}
                                className="db-kpis-inner"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                {kpis.map((k) => (
                                    <KpiCard key={k.label} kpi={k} active={inView} />
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>

                    {/* ---- Charts row 1 ---- */}
                    <div className="db-charts">
                        {/* Main composed / area chart */}
                        <motion.div className="db-chart db-chart--main" variants={staggerItem}>
                            <div className="db-chart-head">
                                <div>
                                    <span className="db-chart-title mono">
                                        {tab === "forecast" ? "REVENUE FORECAST" : tab === "revenue" ? "REVENUE vs TARGET" : "REVENUE · ORDERS · TARGET"}
                                    </span>
                                    <span className="db-chart-sub mono">
                                        {period === "Monthly" ? "12-month trend" : period === "Quarterly" ? "quarterly aggregation" : "YTD cumulative"}
                                    </span>
                                </div>
                                <div className="db-chart-legend-inline">
                                    {tab === "overview" && (
                                        <>
                                            <span className="db-il mono"><i style={{ background: "#00e5ff" }} />Revenue</span>
                                            <span className="db-il mono"><i style={{ background: "#14f195" }} />Orders</span>
                                            <span className="db-il mono"><i style={{ background: "#7b61ff" }} />Target</span>
                                        </>
                                    )}
                                    {tab === "revenue" && (
                                        <>
                                            <span className="db-il mono"><i style={{ background: "#00e5ff" }} />Revenue</span>
                                            <span className="db-il mono"><i style={{ background: "#7b61ff" }} />Target</span>
                                        </>
                                    )}
                                    {tab === "forecast" && (
                                        <>
                                            <span className="db-il mono"><i style={{ background: "#00e5ff" }} />Actual</span>
                                            <span className="db-il mono"><i style={{ background: "#14f195" }} />Forecast</span>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="db-chart-body">
                                <ResponsiveContainer width="100%" height="100%">
                                    {tab === "overview" ? (
                                        <ComposedChart data={filteredTrend} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                                            <defs>
                                                <linearGradient id="dbRev" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.45" />
                                                    <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                                                </linearGradient>
                                                <linearGradient id="dbOrd" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#14f195" stopOpacity="0.6" />
                                                    <stop offset="100%" stopColor="#14f195" stopOpacity="0.15" />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                            <XAxis dataKey="m" tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                            <YAxis yAxisId="left" tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                            <YAxis yAxisId="right" orientation="right" tick={{ fill: "#14f195", fontSize: 9, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                            <Tooltip content={<ChartTooltip />} />
                                            <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#00e5ff" strokeWidth={2} fill="url(#dbRev)" isAnimationActive animationDuration={1200} />
                                            <Bar yAxisId="right" dataKey="orders" fill="url(#dbOrd)" radius={[4, 4, 0, 0]} barSize={10} isAnimationActive animationDuration={1200} />
                                            <Line yAxisId="left" type="monotone" dataKey="target" stroke="#7b61ff" strokeWidth={2} strokeDasharray="5 5" dot={false} isAnimationActive animationDuration={1200} />
                                        </ComposedChart>
                                    ) : tab === "revenue" ? (
                                        <AreaChart data={filteredTrend} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                                            <defs>
                                                <linearGradient id="dbRev2" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.5" />
                                                    <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                            <XAxis dataKey="m" tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                            <Tooltip content={<ChartTooltip />} />
                                            <Area type="monotone" dataKey="revenue" stroke="#00e5ff" strokeWidth={2.5} fill="url(#dbRev2)" isAnimationActive animationDuration={1200} />
                                            <Line type="monotone" dataKey="target" stroke="#7b61ff" strokeWidth={2} strokeDasharray="5 5" dot={false} isAnimationActive animationDuration={1200} />
                                        </AreaChart>
                                    ) : (
                                        <AreaChart data={forecastData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                                            <defs>
                                                <linearGradient id="dbAct" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.5" />
                                                    <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                                                </linearGradient>
                                                <linearGradient id="dbFc" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="0%" stopColor="#14f195" stopOpacity="0.35" />
                                                    <stop offset="100%" stopColor="#14f195" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                            <XAxis dataKey="m" tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                            <Tooltip content={<ChartTooltip />} />
                                            <ReferenceLine x={filteredTrend[filteredTrend.length - 1].m} stroke="rgba(255,255,255,0.15)" strokeDasharray="2 4" label={{ value: "NOW", fill: "#a0aec0", fontSize: 9, fontFamily: "JetBrains Mono", position: "top" }} />
                                            <Area type="monotone" dataKey="actual" stroke="#00e5ff" strokeWidth={2.5} fill="url(#dbAct)" isAnimationActive animationDuration={1200} />
                                            <Area type="monotone" dataKey="forecast" stroke="#14f195" strokeWidth={2.5} strokeDasharray="6 4" fill="url(#dbFc)" isAnimationActive animationDuration={1200} />
                                        </AreaChart>
                                    )}
                                </ResponsiveContainer>
                            </div>
                        </motion.div>

                        {/* Donut chart */}
                        <motion.div className="db-chart db-chart--donut" variants={staggerItem}>
                            <div className="db-chart-head">
                                <span className="db-chart-title mono">REVENUE BY REGION</span>
                                <span className="db-chart-sub mono">share %</span>
                            </div>
                            <div className="db-chart-body db-donut-body">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={regionData}
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius="58%"
                                            outerRadius="80%"
                                            paddingAngle={3}
                                            stroke="none"
                                            isAnimationActive
                                            animationDuration={1200}
                                            onMouseEnter={(_, i) => setActiveRegion(regionData[i].name)}
                                            onMouseLeave={() => setActiveRegion(null)}
                                        >
                                            {regionData.map((d, i) => (
                                                <Cell
                                                    key={i}
                                                    fill={d.color}
                                                    opacity={activeRegion && activeRegion !== d.name ? 0.3 : 1}
                                                    style={{ cursor: "pointer", transition: "opacity 0.25s" }}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<ChartTooltip />} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="db-donut-center">
                                    <span className="db-donut-total">{donutTotal}%</span>
                                    <span className="db-donut-label mono">TOTAL</span>
                                </div>
                            </div>
                            <div className="db-pie-legend">
                                {regionData.map((d) => (
                                    <div
                                        className={`db-legend-item ${activeRegion === d.name ? "db-legend-item--active" : ""}`}
                                        key={d.name}
                                        onMouseEnter={() => setActiveRegion(d.name)}
                                        onMouseLeave={() => setActiveRegion(null)}
                                        onClick={() => setRegion(region === d.name ? "All" : d.name)}
                                    >
                                        <span className="db-legend-dot" style={{ background: d.color }} />
                                        <span className="db-legend-label">{d.name}</span>
                                        <span className="db-legend-val mono">{d.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Bar chart with target line */}
                        <motion.div className="db-chart db-chart--bar" variants={staggerItem}>
                            <div className="db-chart-head">
                                <span className="db-chart-title mono">CHANNEL PERFORMANCE</span>
                                <span className="db-chart-sub mono">ROI vs target</span>
                            </div>
                            <div className="db-chart-body">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={filteredChannels} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                                        <defs>
                                            <linearGradient id="dbBar" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#00e5ff" stopOpacity="1" />
                                                <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.4" />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                                        <XAxis dataKey="name" tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                                        <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                                        <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="url(#dbBar)" isAnimationActive animationDuration={1200} barSize={22} />
                                        <Line type="monotone" dataKey="target" stroke="#7b61ff" strokeWidth={2} strokeDasharray="4 4" dot={false} isAnimationActive animationDuration={1200} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>
                    </div>

                    {/* ---- Charts row 2 ---- */}
                    <div className="db-charts-2">
                        {/* Radar chart */}
                        <motion.div className="db-chart db-chart--radar" variants={staggerItem}>
                            <div className="db-chart-head">
                                <span className="db-chart-title mono">PERFORMANCE RADAR</span>
                                <span className="db-chart-sub mono">current vs benchmark</span>
                            </div>
                            <div className="db-chart-body">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                                        <PolarGrid stroke="rgba(255,255,255,0.08)" />
                                        <PolarAngleAxis dataKey="dim" tick={{ fill: "#a0aec0", fontSize: 10, fontFamily: "JetBrains Mono" }} />
                                        <PolarRadiusAxis tick={false} axisLine={false} />
                                        <Radar name="Benchmark" dataKey="benchmark" stroke="#7b61ff" fill="#7b61ff" fillOpacity={0.12} strokeWidth={1.5} isAnimationActive animationDuration={1200} />
                                        <Radar name="Current" dataKey="current" stroke="#00e5ff" fill="#00e5ff" fillOpacity={0.25} strokeWidth={2} isAnimationActive animationDuration={1200} />
                                        <Tooltip content={<ChartTooltip />} />
                                    </RadarChart>
                                </ResponsiveContainer>
                                <div className="db-radar-legend">
                                    <span className="db-il mono"><i style={{ background: "#00e5ff" }} />Current</span>
                                    <span className="db-il mono"><i style={{ background: "#7b61ff" }} />Benchmark</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Data table */}
                        <motion.div className="db-chart db-chart--table" variants={staggerItem}>
                            <div className="db-chart-head">
                                <span className="db-chart-title mono">TOP PRODUCTS</span>
                                <span className="db-chart-sub mono">by revenue · FY24</span>
                            </div>
                            <div className="db-table-wrap">
                                <table className="db-table">
                                    <thead>
                                        <tr>
                                            <th className="mono">#</th>
                                            <th>Product</th>
                                            <th className="mono">Category</th>
                                            <th className="mono">Revenue</th>
                                            <th>Trend</th>
                                            <th className="mono">Change</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {topProducts.map((p, i) => (
                                            <tr key={p.name}>
                                                <td className="mono db-rank">{String(i + 1).padStart(2, "0")}</td>
                                                <td className="db-product-name">{p.name}</td>
                                                <td className="mono">{p.cat}</td>
                                                <td className="mono">${p.rev}M</td>
                                                <td><Sparkline data={p.spark} color={p.change >= 0 ? "#14f195" : "#ff5f57"} width={56} height={18} /></td>
                                                <td className={`mono ${p.change >= 0 ? "db-up" : "db-down"}`}>
                                                    {p.change >= 0 ? <FaArrowUp /> : <FaArrowDown />} {Math.abs(p.change)}%
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </div>

                    {/* ---- Status bar ---- */}
                    <div className="db-statusbar">
                        <span className="db-status-item mono">
                            <FaDatabase /> Azure Synapse
                        </span>
                        <span className="db-status-item mono">
                            <FaTable /> 12,847 rows
                        </span>
                        <span className="db-status-item mono">
                            <FaStopwatch /> 1.2s
                        </span>
                        <span className="db-status-item mono db-status-spacer">Auto-refresh: 5m</span>
                        <span className="db-status-item mono db-status-right">
                            <span className="db-status-ok" /> All systems operational
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
