// Central data source for the portfolio.
// All content lives here so components stay presentational.

export const profile = {
    name: "DHRUVIN DAVE",
    title: "Senior Data Analyst",
    location: "Gurgaon, India",
    phone: "+91-9876543210",
    email: "dhruv@gmail.com",
    linkedin: "www.linkedin.com/in/dhruv",
    github: "github.com/dhruv",
    summary:
        "A highly analytical and results-driven Data Analyst with years of experience in collecting, organizing, cleaning, and interpreting complex datasets to help businesses make strategic decisions. Skilled in transforming raw data into meaningful insights using SQL, Python, Excel, Power BI, and statistical analysis. Passionate about building dashboards, automating reporting systems, improving data quality, and uncovering business opportunities through data-driven storytelling.",
};

export const liveStats = [
    { label: "Years of Experience", value: 9, suffix: "+", icon: "experience", color: "#00E5FF", delta: "+2", trend: "up", target: 100 },
    { label: "Projects Completed", value: 50, suffix: "+", icon: "projects", color: "#14F195", delta: "+12", trend: "up", target: 100 },
    { label: "Dashboards Built", value: 10, suffix: "+", icon: "dashboards", color: "#7B61FF", delta: "+3", trend: "up", target: 100 },
    { label: "Datasets Processed", value: 100, suffix: "+", icon: "datasets", color: "#00E5FF", delta: "+24", trend: "up", target: 100 },
    { label: "SQL Queries", value: 25, suffix: "K+", icon: "sql", color: "#14F195", delta: "+5K", trend: "up", target: 100 },
    { label: "Data Accuracy", value: 98, suffix: "%", icon: "accuracy", color: "#7B61FF", delta: "+1.2", trend: "up", target: 100 },
];

export const heroWidgets = [
    { name: "Python", icon: "python" },
    { name: "SQL", icon: "sql" },
    { name: "Power BI", icon: "powerbi" },
    { name: "Excel", icon: "excel" },
    { name: "Tableau", icon: "tableau" },
    { name: "Pandas", icon: "pandas" },
    { name: "NumPy", icon: "numpy" },
    { name: "Dashboard", icon: "dashboard" },
];

export const skills = [
    {
        category: "Programming",
        color: "#00E5FF",
        items: [
            { name: "Python", proficiency: 92 },
            { name: "SQL", proficiency: 95 },
        ],
    },
    {
        category: "Visualization",
        color: "#14F195",
        items: [
            { name: "Power BI", proficiency: 90 },
            { name: "Excel", proficiency: 94 },
        ],
    },
    {
        category: "Libraries",
        color: "#7B61FF",
        items: [
            { name: "Pandas", proficiency: 91 },
            { name: "NumPy", proficiency: 88 },
        ],
    },
    {
        category: "Database",
        color: "#00E5FF",
        items: [
            { name: "MySQL", proficiency: 87 },
        ],
    },
    {
        category: "Statistics",
        color: "#14F195",
        items: [
            { name: "Statistical Analysis", proficiency: 85 },
        ],
    },
    {
        category: "Business Intelligence",
        color: "#7B61FF",
        items: [
            { name: "BI Reporting", proficiency: 93 },
            { name: "Machine Learning", proficiency: 78 },
        ],
    },
];

export const tools = [
    { name: "Python", icon: "python", color: "#3776AB", category: "Language", desc: "Core scripting & automation" },
    { name: "SQL", icon: "sql", color: "#00E5FF", category: "Query", desc: "Data extraction & modeling" },
    { name: "Power BI", icon: "powerbi", color: "#F2C811", category: "BI", desc: "Interactive dashboards" },
    { name: "Excel", icon: "excel", color: "#217346", category: "Spreadsheet", desc: "Ad-hoc analysis & modeling" },
    { name: "Pandas", icon: "pandas", color: "#150458", category: "Library", desc: "Tabular data wrangling" },
    { name: "NumPy", icon: "numpy", color: "#013243", category: "Library", desc: "Numerical computing" },
    { name: "VS Code", icon: "vscode", color: "#007ACC", category: "Editor", desc: "Primary dev environment" },
    { name: "Git", icon: "git", color: "#F05032", category: "VCS", desc: "Version control & collaboration" },
    { name: "Jupyter", icon: "jupyter", color: "#F37726", category: "Notebook", desc: "Exploratory analysis" },
    { name: "Power Query", icon: "powerquery", color: "#7B61FF", category: "ETL", desc: "Data shaping & transforms" },
];

export const experience = [
    {
        role: "Senior Data Analyst",
        company: "The Big Data Pvt. Ltd.",
        location: "Gurgaon",
        period: "July 2021 – Present",
        type: "Full-time",
        color: "#00E5FF",
        responsibilities: [
            "Quality assurance of imported data",
            "Collecting, cleaning and organizing datasets",
            "Database analysis and reporting",
            "Metadata management",
            "Security management",
            "Designing dashboards",
            "Improving reporting systems",
            "Testing software upgrades",
            "Supporting strategic business decisions",
        ],
    },
    {
        role: "Junior Data Analyst",
        company: "Hammer Industries",
        location: "Gurgaon",
        period: "July 2018 – June 2021",
        type: "Full-time",
        color: "#14F195",
        responsibilities: [
            "SQL Data Analysis",
            "Excel Reporting",
            "Data Cleaning",
            "Client Reporting",
            "Dashboard Creation",
            "Data Manipulation",
            "Data Validation",
            "Business Reporting",
        ],
    },
    {
        role: "Data Quality Analyst",
        company: "Stark Industries",
        location: "Gurgaon",
        period: "April 2016 – June 2018",
        type: "Full-time",
        color: "#7B61FF",
        responsibilities: [
            "Statistical Analysis",
            "Data Quality Monitoring",
            "Database Performance Evaluation",
            "Storage Optimization",
            "Process Improvement",
            "Collaboration with Database Developers",
        ],
    },
    {
        role: "Intern Analyst",
        company: "Trim Industries",
        location: "Gurgaon",
        period: "September 2015 – March 2016",
        type: "Internship",
        color: "#00E5FF",
        responsibilities: [
            "Data Cleaning",
            "Data Collection",
            "Exploratory Data Analysis",
            "Trend Analysis",
            "Data Preparation",
        ],
    },
];

export const projects = [
    {
        title: "Sales Dashboard",
        tag: "Revenue Analytics",
        problem: "Fragmented sales data across regions made quarterly forecasting unreliable.",
        dataset: "2.4M rows · 5 regions · 2019–2024",
        tools: ["Power BI", "SQL", "Excel"],
        cleaning: "Removed duplicates, standardized currency, imputed missing values.",
        visualization: "KPI cards, trend lines, region heatmap, slicer filters.",
        insights: "Identified a 23% revenue gap in the APAC mid-market segment.",
        impact: "Re-allocated sales targets and recovered $1.2M in pipeline.",
        results: "+18% forecast accuracy · 40% faster reporting",
        gradient: "linear-gradient(135deg, #00E5FF, #14F195)",
    },
    {
        title: "HR Analytics Dashboard",
        tag: "People Analytics",
        problem: "High attrition with no clear drivers identified by HR leadership.",
        dataset: "12K employees · attrition logs · exit interviews",
        tools: ["Python", "Pandas", "Power BI"],
        cleaning: "Joined 6 HR tables, normalized job roles, encoded survey responses.",
        visualization: "Attrition funnel, satisfaction radar, tenure distribution.",
        insights: "Employees in 2–3 year tenure band were 2.4x more likely to leave.",
        impact: "Launched retention program reducing attrition by 31%.",
        results: "-31% attrition · 92% engagement score",
        gradient: "linear-gradient(135deg, #7B61FF, #00E5FF)",
    },
    {
        title: "Financial Dashboard",
        tag: "Finance",
        problem: "Manual month-end close took 9 days with reconciliation errors.",
        dataset: "GL entries · 3 entities · 36 months",
        tools: ["SQL", "Excel", "Power Query"],
        cleaning: "Reconciled inter-company transactions, flagged anomalies via z-score.",
        visualization: "Cash flow waterfall, P&L bridge, variance heatmap.",
        insights: "Detected $340K in duplicate vendor payments.",
        impact: "Automated close reduced cycle from 9 to 3 days.",
        results: "-66% close time · $340K recovered",
        gradient: "linear-gradient(135deg, #14F195, #7B61FF)",
    },
    {
        title: "Covid Dashboard",
        tag: "Public Health",
        problem: "Public health officials needed real-time regional trend visibility.",
        dataset: "WHO + state datasets · daily case counts",
        tools: ["Python", "Tableau", "Pandas"],
        cleaning: "Standardized date formats, merged geocodes, smoothed 7-day averages.",
        visualization: "Choropleth map, doubling-rate line, vaccination funnel.",
        insights: "Rural districts lagged urban centers by 6 weeks in vaccine uptake.",
        impact: "Informed targeted vaccination drives in 14 districts.",
        results: "Live tracker · 50K+ monthly views",
        gradient: "linear-gradient(135deg, #00E5FF, #7B61FF)",
    },
    {
        title: "Retail Analytics",
        tag: "Retail",
        problem: "Inventory shrinkage and stockouts were eroding margins.",
        dataset: "POS transactions · 80 stores · 18 months",
        tools: ["SQL", "Power BI", "Excel"],
        cleaning: "Cleaned SKU master, mapped store IDs, removed test transactions.",
        visualization: "Basket analysis, ABC/XYZ matrix, stockout alerts.",
        insights: "Top 5% SKUs drove 42% of revenue; 12% were chronic stockouts.",
        impact: "Rebalanced inventory, cutting stockouts by 37%.",
        results: "+12% margin · -37% stockouts",
        gradient: "linear-gradient(135deg, #14F195, #00E5FF)",
    },
    {
        title: "Netflix Dashboard",
        tag: "Content Analytics",
        problem: "Content team lacked a view of genre performance over time.",
        dataset: "Title metadata · 8K titles · viewership logs",
        tools: ["Python", "Pandas", "Tableau"],
        cleaning: "Parsed multi-label genres, normalized durations, deduped titles.",
        visualization: "Genre trend area, release calendar, rating scatter.",
        insights: "Documentary viewership grew 3.1x post-2021.",
        impact: "Guided content acquisition strategy toward documentaries.",
        results: "+22% watch-time · data-led licensing",
        gradient: "linear-gradient(135deg, #7B61FF, #14F195)",
    },
    {
        title: "Customer Segmentation",
        tag: "Marketing",
        problem: "One-size-fits-all campaigns yielded low conversion.",
        dataset: "100K customers · RFM + behavioral features",
        tools: ["Python", "NumPy", "Power BI"],
        cleaning: "Engineered RFM scores, scaled features, handled outliers.",
        visualization: "Segment scatter, cluster profiles, conversion funnel.",
        insights: "4 distinct segments; 'Champions' drove 61% of revenue.",
        impact: "Personalized campaigns lifted conversion by 27%.",
        results: "+27% conversion · 4 segments",
        gradient: "linear-gradient(135deg, #00E5FF, #7B61FF)",
    },
    {
        title: "Marketing Dashboard",
        tag: "Marketing",
        problem: "Multi-channel spend had no unified ROI view.",
        dataset: "Ad spend · 6 channels · 24 months",
        tools: ["SQL", "Power BI", "Excel"],
        cleaning: "Unified channel naming, attributed conversions, removed bots.",
        visualization: "Channel ROI bars, CAC trend, funnel by channel.",
        insights: "Paid social CAC was 2.8x email; email had highest LTV/CAC.",
        impact: "Reallocated budget, improving blended ROI by 34%.",
        results: "+34% ROI · -22% CAC",
        gradient: "linear-gradient(135deg, #14F195, #7B61FF)",
    },
    {
        title: "Supply Chain Analytics",
        tag: "Operations",
        problem: "Unpredictable lead times caused excess safety stock.",
        dataset: "PO + shipment logs · 3 years",
        tools: ["Python", "SQL", "Power BI"],
        cleaning: "Joined PO to shipments, flagged late deliveries, imputed lead times.",
        visualization: "Lead-time distribution, vendor scorecard, inventory turns.",
        insights: "2 vendors caused 68% of late shipments.",
        impact: "Renegotiated SLAs, cutting safety stock by 19%.",
        results: "-19% safety stock · +14% OTIF",
        gradient: "linear-gradient(135deg, #00E5FF, #14F195)",
    },
    {
        title: "Bank Loan Analysis",
        tag: "Risk Analytics",
        problem: "Loan default prediction relied on manual underwriting.",
        dataset: "45K loan records · 30 features",
        tools: ["Python", "Pandas", "Power BI"],
        cleaning: "Handled missing credit scores, encoded categoricals, balanced classes.",
        visualization: "Default rate by segment, risk heatmap, DTI distribution.",
        insights: "DTI > 40% and short credit history doubled default risk.",
        impact: "Risk-based pricing reduced defaults by 21%.",
        results: "-21% defaults · automated scoring",
        gradient: "linear-gradient(135deg, #7B61FF, #00E5FF)",
    },
];

export const caseStudies = [
    {
        title: "Sales Performance Turnaround",
        challenge: "Regional sales were declining with no single source of truth.",
        approach: "Built an end-to-end Power BI model with star schema and DAX measures.",
        cleaning: "Consolidated 5 regional exports, unified product keys, removed returns.",
        eda: "Trend, seasonality, and cohort analysis on 2.4M transactions.",
        dashboard: "Interactive KPI dashboard with drill-through to transaction level.",
        insights: "APAC mid-market underperforming; Q3 seasonality drove 30% of revenue.",
        recommendation: "Realign quotas and launch APAC mid-market enablement program.",
        color: "#00E5FF",
    },
    {
        title: "HR Attrition Reduction",
        challenge: "Attrition spiked to 24% with no clear drivers.",
        approach: "Python-based EDA + Power BI storytelling for HR leadership.",
        cleaning: "Joined 6 HR tables, encoded survey data, handled missing tenure.",
        eda: "Correlation analysis, tenure bands, satisfaction vs attrition.",
        dashboard: "Attrition command center with filters by band and role.",
        insights: "2–3 year tenure band 2.4x more likely to leave.",
        recommendation: "Launch targeted retention program for mid-tenure staff.",
        color: "#14F195",
    },
    {
        title: "Financial Close Automation",
        challenge: "Month-end close took 9 days with reconciliation errors.",
        approach: "SQL + Power Query pipeline to automate reconciliation.",
        cleaning: "Reconciled inter-company entries, z-score anomaly detection.",
        eda: "Variance analysis across 36 months of GL data.",
        dashboard: "Cash flow waterfall and P&L bridge with variance heatmap.",
        insights: "$340K in duplicate vendor payments identified.",
        recommendation: "Automate close and implement duplicate-payment controls.",
        color: "#7B61FF",
    },
];

export const certifications = [
    {
        title: "Maintaining Data and its Integrity",
        issuer: "Indian Institute of Technology Bombay",
        year: "2015",
        color: "#00E5FF",
    },
    {
        title: "Power BI Data Analyst Associate",
        issuer: "Microsoft",
        year: "2022",
        color: "#14F195",
    },
    {
        title: "SQL for Data Science",
        issuer: "Coursera",
        year: "2020",
        color: "#7B61FF",
    },
    {
        title: "Python for Data Analysis",
        issuer: "DataCamp",
        year: "2021",
        color: "#00E5FF",
    },
];

export const achievements = [
    { value: 50, suffix: "+", label: "Projects", color: "#00E5FF" },
    { value: 100, suffix: "+", label: "Datasets", color: "#14F195" },
    { value: 98, suffix: "%", label: "Accuracy", color: "#7B61FF" },
    { value: 10, suffix: "+", label: "Dashboards", color: "#00E5FF" },
];

export const education = [
    {
        degree: "Bachelor of Technology",
        field: "Computer Science Engineering",
        institution: "Birla Institute of Technology and Science",
        location: "Noida",
        year: "2016",
        achievements: "Graduated with distinction; data structures & analytics focus.",
        color: "#00E5FF",
    },
    {
        degree: "Course Certificate",
        field: "Maintaining Data and its Integrity",
        institution: "Indian Institute of Technology Bombay",
        location: "Mumbai",
        year: "2015",
        achievements: "Top performer in data quality and integrity module.",
        color: "#14F195",
    },
];

export const blog = [
    {
        title: "SQL Optimization: From 9 Minutes to 9 Seconds",
        excerpt: "How indexing, CTEs, and query restructuring transformed a slow reporting query.",
        topic: "SQL Optimization",
        readTime: "6 min",
        date: "2024-03-12",
        color: "#00E5FF",
    },
    {
        title: "Automating Reports with Python",
        excerpt: "A practical guide to replacing manual Excel work with a Python pipeline.",
        topic: "Python Automation",
        readTime: "8 min",
        date: "2024-02-02",
        color: "#14F195",
    },
    {
        title: "5 Power BI Tricks You Probably Missed",
        excerpt: "Field parameters, calculation groups, and dynamic formatting demystified.",
        topic: "Power BI Tricks",
        readTime: "5 min",
        date: "2024-01-18",
        color: "#7B61FF",
    },
    {
        title: "Designing Dashboards That Executives Love",
        excerpt: "Information hierarchy, color theory, and the art of the KPI card.",
        topic: "Dashboard Design",
        readTime: "7 min",
        date: "2023-12-05",
        color: "#00E5FF",
    },
    {
        title: "Machine Learning Basics for Analysts",
        excerpt: "A no-math intro to clustering, classification, and when to use them.",
        topic: "Machine Learning Basics",
        readTime: "9 min",
        date: "2023-11-20",
        color: "#14F195",
    },
];

export const testimonials = [
    {
        quote:
            "Dhruvin turned our raw sales data into a dashboard that actually changed how we plan quarters. His storytelling with data is exceptional.",
        name: "Aarav Mehta",
        role: "VP Sales, The Big Data Pvt. Ltd.",
        color: "#00E5FF",
    },
    {
        quote:
            "He automated a reporting process that used to take our team three days every month. Now it runs in minutes. Game changer.",
        name: "Sara Kapoor",
        role: "Head of Finance, Hammer Industries",
        color: "#14F195",
    },
    {
        quote:
            "Rare to find an analyst who understands both the numbers and the business. Dhruvin's insights directly shaped our retention strategy.",
        name: "Rohan Verma",
        role: "CHRO, Stark Industries",
        color: "#7B61FF",
    },
    {
        quote:
            "The dashboards he built became the single source of truth across departments. Clean, fast, and genuinely beautiful.",
        name: "Priya Nair",
        role: "Director of Analytics, Trim Industries",
        color: "#00E5FF",
    },
];

export const languages = ["English", "Hindi"];

export const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Dashboard", href: "#dashboard" },
    { label: "Contact", href: "#contact" },
];
