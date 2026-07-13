import {
    SiPython,
    SiMysql,
    SiPandas,
    SiNumpy,
    SiGit,
    SiJupyter,
} from "react-icons/si";
import {
    FaDatabase,
    FaChartBar,
    FaChartLine,
    FaChartPie,
    FaChartArea,
    FaProjectDiagram,
    FaBullseye,
    FaCheckDouble,
    FaCode,
    FaFileExcel,
    FaLaptopCode,
    FaTable,
} from "react-icons/fa";
import type { IconType } from "react-icons";

// Maps string keys (used in data) to react-icons components.
// Some brand icons (Power BI, VS Code, Tableau) aren't in this react-icons
// version, so we substitute close semantic equivalents.
export const iconMap: Record<string, IconType> = {
    python: SiPython,
    sql: SiMysql,
    powerbi: FaChartBar,
    excel: FaFileExcel,
    pandas: SiPandas,
    numpy: SiNumpy,
    vscode: FaCode,
    git: SiGit,
    jupyter: SiJupyter,
    tableau: FaChartLine,
    powerquery: FaTable,
    dashboard: FaChartBar,
    experience: FaChartLine,
    projects: FaProjectDiagram,
    dashboards: FaChartPie,
    datasets: FaDatabase,
    accuracy: FaBullseye,
    code: FaCode,
    chart: FaChartArea,
    check: FaCheckDouble,
    laptop: FaLaptopCode,
};

export function getIcon(key: string): IconType {
    return iconMap[key] ?? FaChartBar;
}
