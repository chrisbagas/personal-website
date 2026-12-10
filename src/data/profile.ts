export type Stat = { value: string; label: string };

export type SkillGroup = { group: string; items: string[] };

export type Role = {
  company: string;
  role: string;
  type?: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  tech: string[];
};

export type School = {
  school: string;
  degree: string;
  location: string;
  start: string;
  end: string;
  detail?: string;
};

export type Project = {
  repo: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const profile = {
  name: "Christopher Bagas Laiputra",
  shortName: "Bagas",
  role: "Data Engineer & Analyst",
  location: "Bogor, Indonesia",
  photo: "/profile.jpg",
  tagline:
    "I build data pipelines, automation and dashboards that turn messy retail data into decisions, from PySpark on Databricks to Power BI.",
  about:
    "Computer Science graduate (Universitas Indonesia) with 1.5 years of production data engineering, automation and analysis at PT. Unilever Indonesia, where I own an end-to-end omnichannel pricing governance platform across 13 retail channels. I work across the full data stack, from pipelines in Python, Databricks and PySpark to star-schema modelling and Power BI dashboards.",
  stats: [
    { value: "96.7%", label: "faster pricing pipeline" },
    { value: "13", label: "retail channels automated" },
    { value: "680 h", label: "manual work removed" },
  ] satisfies Stat[],
};

export const links = {
  email: "bagaslpt.2@gmail.com",
  emailHref:
    "mailto:bagaslpt.2@gmail.com?subject=" + encodeURIComponent("Hello Bagas"),
  whatsappHref:
    "https://wa.me/6281219758677?text=" +
    encodeURIComponent(
      "Hi Bagas, I found your website and would like to connect.",
    ),
  whatsappDisplay: "+62 812-1975-8677",
  github: "https://github.com/chrisbagas",
  githubRepos: "https://github.com/chrisbagas?tab=repositories",
  linkedin: "https://www.linkedin.com/in/bagaslpt",
};

export const skills: SkillGroup[] = [
  { group: "Programming", items: ["Python", "SQL", "JavaScript", "Go", "Java"] },
  {
    group: "Data Engineering",
    items: ["PySpark", "Databricks", "ETL/ELT Pipelines", "Power Automate"],
  },
  {
    group: "Analytics & BI",
    items: ["Power BI", "Star Schema Modeling", "DAX", "KPI Dashboards"],
  },
  {
    group: "Databases",
    items: ["SQL Server", "PostgreSQL", "Excel (Advanced)"],
  },
  {
    group: "ML & AI",
    items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Time Series"],
  },
  {
    group: "Cloud & DevOps",
    items: ["Azure Databricks", "AWS", "Git", "Docker"],
  },
];

export const experience: Role[] = [
  {
    company: "PT. Unilever Indonesia Tbk.",
    role: "Financial Data Engineer & Analyst",
    type: "Contract",
    location: "South Tangerang",
    start: "Mar 2025",
    end: "Present",
    bullets: [
      "Sole architect and owner of an end-to-end Price Governance Platform, from multi-source ingestion and SKU normalisation to executive Power BI dashboards across 13 retail channels.",
      "Migrated the pipeline stack from Power Automate to parallelised PySpark jobs on Databricks, cutting each run from 5–6 hours to under 10 minutes (96.7% faster).",
      "Designed star-schema Power BI models behind five executive dashboards: price governance, SPI/CPI tracking, price outliers, price-to-promo and Max VRR breach alerts.",
    ],
    tech: ["Python", "PySpark", "Databricks", "Power BI", "SQL", "Selenium", "Appium"],
  },
  {
    company: "PT. Unilever Indonesia Tbk.",
    role: "Financial Data Automation Engineer",
    type: "Intern",
    location: "South Tangerang",
    start: "Sep 2024",
    end: "Mar 2025",
    bullets: [
      "Built the Price Governance Platform from zero: an automated scraping framework across 10+ retail channels that eliminated 680 hours of manual effort per cycle (99.97% less labour).",
      "Automated Max Promo analysis to detect overlapping promotions and guidance breaches, cutting report generation time by 50%.",
      "Retained on contract after the internship to keep owning and expanding the live production systems.",
    ],
    tech: ["Python", "Power Automate", "Appium", "BlueStacks", "SQL", "Excel"],
  },
  {
    company: "PT. Astra International Tbk. – PT. Serasi Autoraya",
    role: "AI Engineer & Data Scientist",
    type: "Intern",
    location: "Jakarta",
    start: "Aug 2023",
    end: "Dec 2023",
    bullets: [
      "Delivered a dynamic pricing model for automotive sales on Azure Databricks, trained on 10,000+ car sales records.",
      "Built a fleet predictive-maintenance pipeline in 2 months over 1M+ OBD sensor records and 10,000+ maintenance logs.",
      "Set up an MLOps pipeline on Databricks that retrains models and raises alerts when performance drops below set thresholds.",
    ],
    tech: ["Python", "TensorFlow", "Spark SQL", "Azure Databricks"],
  },
];

export const education: School[] = [
  {
    school: "Universitas Indonesia",
    degree: "Bachelor of Computer Science",
    location: "Depok, Indonesia",
    start: "Sep 2020",
    end: "Jul 2024",
    detail: "GPA 3.87 / 4.00",
  },
  {
    school: "Bangkit Academy",
    degree: "Certificate in Machine Learning (Apprentice)",
    location: "Online",
    start: "Feb 2023",
    end: "Jul 2023",
  },
];

export const projects: Project[] = [
  {
    repo: "chrisbagas/retail-price-tracker",
    title: "Retail Price Tracker",
    description:
      "PySpark/Databricks pipeline that tracks retail prices across e-commerce, hypermarket, minimarket and health & beauty channels by joining scraped product data against Base Floor Price thresholds.",
    highlights: [
      "Per-retailer ingestion that stamps account, date and week metadata from source files",
      "Quarterly BFP joins with alerts for unmapped Top 58 SKUs",
      "Writes a combined price-track parquet and Unity Catalog tables per channel",
    ],
    tags: ["Python", "PySpark", "Databricks", "Unity Catalog"],
  },
  {
    repo: "chrisbagas/manhwa-translator",
    title: "Dalbit: Local Manhwa Translator",
    description:
      "Browser extension that translates whole Korean manhwa chapters on your own machine. OCR and translation run in the browser: no server, no API keys, and images never leave the device.",
    highlights: [
      "Handles lazy-loaded pages and 40,000 px long-scroll strips with bounded, overlapping tiles",
      "Combines two OCR readers, halving character error rate from 10.4% to 5.1%",
      "Non-destructive overlays that keep sound effects and game-style stat windows readable",
    ],
    tags: ["TypeScript", "Browser Extension", "OCR", "On-device ML"],
  },
];
