export interface NavItem {
  label: string;
  href: string;
}

export interface SkillItem {
  number: number;
  symbol: string;
  name: string;
  category: "Languages" | "Visualization & BI" | "ML & AI" | "Data Engineering" | "Cloud & Tools";
  description: string;
  projects: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  category: "AI & Agents" | "ML & Forecasting" | "Computer Vision" | "BI & Automation";
  role: string;
  description: string;
  features: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  link?: string;
  github?: string;
  uiType:
    | "legal-rag"
    | "cloud-ml"
    | "finance-kpi"
    | "denver-congestion"
    | "text-finetuning"
    | "inventory-alert"
    | "yvr-vision"
    | "vancouver-traffic"
    | "wildfire-ai";
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  year: string;
  badge?: string;
  link?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights?: string[];
  type: "Work" | "Education" | "Internship";
  tags?: string[];
}

export interface AchievementItem {
  number: string;
  suffix?: string;
  label: string;
  caption: string;
  detail: string;
  logo: string;
  index: string;
}

export const PROFILE = {
  name: "Gunjan Paladiya",
  preferredName: "Gunjan Paladiya",
  handle: "gunjan-paladiya",
  ghostWord: "Gunjan",
  headline: "Data Analyst · Data Scientist · AI & Python Developer",
  subheading:
    "Data (Python) Developer & Analyst — turning complex datasets into executive KPI dashboards, automated workflows, and production ML systems.",
  availability: "Available for Data Analyst / Data Scientist / AI Engineer roles",
  location: "Vancouver, BC (Canadian PR)",
  email: "gunjanpaladiya89@gmail.com",
  phone: "+1 778-885-8639",
  phoneUrl: "tel:+17788858639",
  linkedin: "https://www.linkedin.com/in/gunjan-paladiya-data-scientist",
  github: "https://github.com/gunjan-paladiya",
  resumePath: "/resume.pdf",
  avatarPath: "/hero/gunjan-avatar.jpg",
  photoPath: "/hero/gunjan-photo.jpg",
  summaryVerbatim:
    "Python developer and data practitioner based in Vancouver (Canadian PR, available full-time on-site) with 3+ years of experience. Programmed production Python tools, automated analyst workflows, and built KPI dashboards. Developed data pipelines, Power BI reporting, and AWS SageMaker ML models that achieved a 9% revenue uplift and 15% gain in forecast accuracy. Collaborated with engineering, product, and analyst teams to investigate pipeline issues, systematize QA checks, and reduce manual reporting by 30%. Hold a Master's in Analytics (GPA 3.97/4.0) and a B.E. in Computer Engineering.",
  quote:
    "Data analyst by foundation, Python developer and ML builder by execution.",
  idDetails: {
    idNumber: "GP-2026-VAN",
    dept: "Data & AI Engineering",
    validTill: "Canadian PR · Permanent",
    signature: "Gunjan Paladiya",
  },
};

export const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Certifications", href: "#certifications" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_CATEGORIES = [
  "All",
  "Languages",
  "Visualization & BI",
  "ML & AI",
  "Data Engineering",
  "Cloud & Tools",
] as const;

export const SKILLS: SkillItem[] = [
  {
    number: 1,
    symbol: "Py",
    name: "Python",
    category: "Languages",
    description:
      "Production scripting, Pandas, NumPy, FastAPI services, automated analytics workflows, and ML pipelines.",
    projects: ["Agentic Legal Research Assistant", "Inventory Low-Stock Alert System", "Denver Airport Congestion"],
  },
  {
    number: 2,
    symbol: "Sq",
    name: "SQL",
    category: "Languages",
    description:
      "Complex analytical queries, cross-system reconciliation, and multi-table transformations across SQL Server, PostgreSQL, Oracle, and BigQuery.",
    projects: ["Finance Analytics & KPI Dashboard", "Denver Airport Congestion", "Exomoon Data Consolidation"],
  },
  {
    number: 3,
    symbol: "R",
    name: "R",
    category: "Languages",
    description:
      "Statistical modeling, exploratory data analysis, and quantitative validation.",
    projects: ["Predictive Analytics", "Canada Wildfire Analysis"],
  },
  {
    number: 4,
    symbol: "Fa",
    name: "FastAPI",
    category: "Languages",
    description:
      "High-performance Python API backends powering LLM orchestration, RAG retrieval, and automated data services.",
    projects: ["Agentic Legal Research Assistant", "Softag Production Services"],
  },
  {
    number: 5,
    symbol: "Dx",
    name: "DAX",
    category: "Languages",
    description:
      "Semantic models, standardized KPI calculations, and financial reconciliation measures in Power BI.",
    projects: ["Finance Analytics & KPI Dashboard", "Exomoon Executive Reporting"],
  },

  {
    number: 6,
    symbol: "Pb",
    name: "Power BI",
    category: "Visualization & BI",
    description:
      "Executive KPI dashboards, DAX semantic models, Power Query shaping, and operational performance monitoring.",
    projects: ["Finance Analytics & KPI Dashboard", "Denver Airport Congestion", "Exomoon KPI Suite"],
  },
  {
    number: 7,
    symbol: "Tb",
    name: "Tableau",
    category: "Visualization & BI",
    description:
      "Interactive visual analytics and executive dashboards surfacing trends, anomalies, and planning insights.",
    projects: ["Finance Analytics & KPI Dashboard", "Exomoon Financial Forecasting"],
  },
  {
    number: 8,
    symbol: "Xl",
    name: "Excel",
    category: "Visualization & BI",
    description:
      "Pivot modeling, reconciliation checks, ad-hoc financial analysis, and automated reporting handoffs.",
    projects: ["Finance Analytics & KPI Dashboard", "Operational KPI Reporting"],
  },
  {
    number: 9,
    symbol: "Ds",
    name: "Data Storytelling",
    category: "Visualization & BI",
    description:
      "Translating business data requirements into clear executive narratives and self-service KPI dictionaries.",
    projects: ["Finance Analytics & KPI Dashboard", "Canada Wildfire Analysis"],
  },

  {
    number: 10,
    symbol: "Xg",
    name: "XGBoost",
    category: "ML & AI",
    description:
      "Gradient boosted models for demand forecasting, congestion classification, and tabular risk prediction.",
    projects: ["Denver Airport Congestion", "Exomoon Revenue Forecasting"],
  },
  {
    number: 11,
    symbol: "Rf",
    name: "Random Forest",
    category: "ML & AI",
    description:
      "Robust ensemble regression and classification with feature importance evaluation and hyperparameter tuning.",
    projects: ["Denver Airport Congestion", "Text Classification via Fine-Tuning"],
  },
  {
    number: 12,
    symbol: "Pt",
    name: "PyTorch",
    category: "ML & AI",
    description:
      "Fine-tuning AWD-LSTM language models, custom YOLOv9/v9c computer vision pipelines, and neural networks.",
    projects: ["Text Classification via Fine-Tuning", "YVR Hackathon", "Transportation Using Deep Learning"],
  },
  {
    number: 13,
    symbol: "Ts",
    name: "Time Series",
    category: "ML & AI",
    description:
      "Operational and financial forecasting, seasonality modeling, and precision-recall trade-off evaluation.",
    projects: ["Exomoon SageMaker Forecasting", "Denver Airport Congestion"],
  },
  {
    number: 14,
    symbol: "Lg",
    name: "LangGraph",
    category: "ML & AI",
    description:
      "Stateful multi-agent orchestration for retrieval-augmented generation and multi-step analytical workflows.",
    projects: ["Agentic Legal Research Assistant", "Softag LLM Pipelines"],
  },
  {
    number: 15,
    symbol: "Ai",
    name: "LLMs & RAG",
    category: "ML & AI",
    description:
      "Document ingestion, vector retrieval, prompt engineering, and structured answer synthesis with OpenAI and LangChain.",
    projects: ["Agentic Legal Research Assistant", "Inventory Low-Stock Alert System"],
  },
  {
    number: 16,
    symbol: "Ad",
    name: "Anomaly Detection",
    category: "ML & AI",
    description:
      "Identifying outliers in airport congestion, operational datasets, and time-series metrics.",
    projects: ["Denver Airport Congestion", "Exomoon Anomaly Detection"],
  },
  {
    number: 17,
    symbol: "Ab",
    name: "A/B Testing",
    category: "ML & AI",
    description:
      "Controlled experimentation, hypothesis testing, and statistical significance validation.",
    projects: ["Exomoon Analytics", "Predictive Analytics"],
  },

  {
    number: 18,
    symbol: "Et",
    name: "ETL / ELT",
    category: "Data Engineering",
    description:
      "Building reproducible pipelines across REST APIs, relational SQL databases, and cloud data warehouses.",
    projects: ["Softag Data Pipelines", "Finance Analytics & KPI Dashboard"],
  },
  {
    number: 19,
    symbol: "Dm",
    name: "Data Modeling",
    category: "Data Engineering",
    description:
      "Designing clean relational and semantic schemas, business glossaries, and standardized KPI definitions.",
    projects: ["Finance Analytics & KPI Dashboard", "Softag Governance"],
  },
  {
    number: 20,
    symbol: "Dq",
    name: "Data Quality",
    category: "Data Engineering",
    description:
      "Automated schema validation checks, structured run logs, and cross-system discrepancy resolution.",
    projects: ["Softag Data & AI Pipelines", "Exomoon SQL Auditing"],
  },
  {
    number: 21,
    symbol: "Pa",
    name: "Power Automate",
    category: "Data Engineering",
    description:
      "Scheduled report distribution, automated refresh workflows, and eliminating manual spreadsheet exports.",
    projects: ["Finance Analytics & KPI Dashboard", "Exomoon Weekly Reporting"],
  },
  {
    number: 22,
    symbol: "Ap",
    name: "REST APIs",
    category: "Data Engineering",
    description:
      "Integrating external services including Slack API, Google Sheets, TomTom traffic feeds, and backend microservices.",
    projects: ["Inventory Low-Stock Alert System", "Transportation Using Deep Learning"],
  },

  {
    number: 23,
    symbol: "Aw",
    name: "AWS",
    category: "Cloud & Tools",
    description:
      "End-to-end ML training, tuning, and containerized endpoint deployment on AWS SageMaker.",
    projects: ["Cloud ML Inference Platform", "Agentic Legal Research Assistant"],
  },
  {
    number: 24,
    symbol: "Sf",
    name: "Snowflake",
    category: "Cloud & Tools",
    description:
      "Cloud data warehousing and consolidating multi-system SQL tables for unified BI reporting.",
    projects: ["Finance Analytics & KPI Dashboard", "Exomoon Data Migration"],
  },
  {
    number: 25,
    symbol: "Az",
    name: "Azure",
    category: "Cloud & Tools",
    description:
      "Cloud data infrastructure, automated analytics workflows, and enterprise BI integration.",
    projects: ["Cloud Analytics Workflows"],
  },
  {
    number: 26,
    symbol: "Mf",
    name: "MLflow",
    category: "Cloud & Tools",
    description:
      "Experiment tracking, model artifact versioning, and pre-release validation gates.",
    projects: ["Cloud ML Inference Platform"],
  },
  {
    number: 27,
    symbol: "Dk",
    name: "Docker",
    category: "Cloud & Tools",
    description:
      "Containerizing Python ML services, FastAPI backends, and reproducible inference endpoints.",
    projects: ["Cloud ML Inference Platform", "Agentic Legal Research Assistant"],
  },
  {
    number: 28,
    symbol: "Tf",
    name: "Terraform",
    category: "Cloud & Tools",
    description:
      "Infrastructure-as-code for repeatable, version-controlled cloud ML deployments.",
    projects: ["Cloud ML Inference Platform"],
  },
  {
    number: 29,
    symbol: "Gt",
    name: "Git & CI/CD",
    category: "Cloud & Tools",
    description:
      "GitHub Actions CI/CD pipelines for automated testing, model validation, and cloud releases.",
    projects: ["Agentic Legal Research Assistant", "Cloud ML Inference Platform"],
  },
  {
    number: 30,
    symbol: "Jr",
    name: "JIRA & Confluence",
    category: "Cloud & Tools",
    description:
      "Cross-functional project tracking, data dictionaries, and architecture documentation.",
    projects: ["Softag Data Governance", "Finance Analytics & KPI Dashboard"],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "AI & Agents",
  "ML & Forecasting",
  "Computer Vision",
  "BI & Automation",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "finance-analytics-kpi",
    index: "01",
    title: "Finance Analytics & KPI Dashboard",
    kicker: "BI & Financial Reconciliation",
    category: "BI & Automation",
    role: "Data & BI Developer",
    description:
      "Built a multi-source financial analytics and reconciliation platform with complex SQL transformations, DAX semantic models, standardized KPI definitions, and Tableau/Power BI dashboards for weekly and monthly executive reporting.",
    features: [
      "Consolidated multi-source financial tables with complex SQL transformations and reconciliation checks.",
      "Engineered DAX semantic models and Power Query pipelines for standardized executive KPIs.",
      "Automated report distribution and scheduled data refreshes via Power Automate.",
      "Authored a full data dictionary and business glossary enabling self-service analytics across Finance and Operations.",
    ],
    metrics: [
      { label: "Stack", value: "SQL + DAX" },
      { label: "Refresh", value: "Automated" },
      { label: "Reporting", value: "Weekly / MoM" },
    ],
    tech: ["SQL", "Snowflake", "Power BI", "DAX", "Power Query", "Tableau", "Python", "Power Automate"],
    uiType: "finance-kpi",
  },
  {
    id: "denver-airport-congestion",
    index: "02",
    title: "Denver Airport Congestion Prediction",
    kicker: "Predictive Analytics · Regression & Classification",
    category: "ML & Forecasting",
    role: "ML & Data Analyst",
    description:
      "Analyzed historical flight and operational datasets to forecast airport congestion delays and classify congestion status across Random Forest, Gradient Boosting, SVM, Decision Tree, and Neural Network models.",
    features: [
      "Scenario 1 (Regression): Random Forest achieved R² = 0.66 and RMSE = 3.51 (vs. Linear Regression R² = 0.36, SVM R² = 0.09) using temperature and day-of-week features.",
      "Scenario 2 (Classification): Random Forest reached 84% overall accuracy (86% precision on normal conditions, 42% recall on congested periods).",
      "Engineered time-window features with Gradient Boosting achieving 83% accuracy (33% congested recall) vs. 77% Decision Tree and 78% Neural Network.",
      "Evaluated precision-recall dynamics and misclassification trade-offs in interactive Power BI dashboards.",
    ],
    metrics: [
      { label: "Classification", value: "84% Acc" },
      { label: "Regression R²", value: "0.66" },
      { label: "RMSE", value: "3.51" },
    ],
    tech: ["Python", "SQL", "Power BI", "Random Forest", "Gradient Boosting", "Scikit-learn"],
    link: "https://github.com/gunjan-paladiya/Congestion-prediction-at-Denver-International-Airport",
    github: "https://github.com/gunjan-paladiya/Congestion-prediction-at-Denver-International-Airport",
    uiType: "denver-congestion",
  },
  {
    id: "agentic-legal-research",
    index: "03",
    title: "Agentic Legal Research Assistant",
    kicker: "Multi-Agent AI · LangGraph & RAG",
    category: "AI & Agents",
    role: "AI & Backend Engineer",
    description:
      "Designed and deployed a multi-agent AI system combining retrieval-augmented generation with LangGraph orchestration to execute complex multi-step legal research queries end-to-end, from document ingestion through structured answer synthesis.",
    features: [
      "Orchestrated multi-step legal query planning, retrieval, and citation synthesis using LangGraph and OpenAI.",
      "Built FastAPI microservices for document ingestion, vector indexing, and structured response delivery.",
      "Implemented automated testing, Docker containerization, Kubernetes orchestration, and GitHub Actions CI/CD on AWS.",
      "Documented data flows, prompt templates, and system architecture for team reproducibility and extensibility.",
    ],
    metrics: [
      { label: "Orchestration", value: "LangGraph" },
      { label: "API Layer", value: "FastAPI" },
      { label: "Deploy", value: "AWS + K8s" },
    ],
    tech: ["Python", "LangGraph", "OpenAI", "RAG", "FastAPI", "Docker", "Kubernetes", "GitHub Actions", "AWS"],
    uiType: "legal-rag",
  },
  {
    id: "cloud-ml-platform",
    index: "04",
    title: "Cloud ML Inference Platform",
    kicker: "MLOps · AWS SageMaker & Terraform",
    category: "ML & Forecasting",
    role: "ML Platform Engineer",
    description:
      "Built a production ML platform on AWS covering the full lifecycle — feature pipelines, model training and hyperparameter tuning, MLflow experiment tracking, and containerized SageMaker endpoints.",
    features: [
      "Automated feature engineering, training, and hyperparameter tuning workflows on AWS SageMaker.",
      "Tracked experiments, metrics, and versioned model artifacts end-to-end in MLflow.",
      "Implemented a GitHub Actions CI/CD pipeline that validates model quality gates before every release.",
      "Managed all cloud infrastructure via Terraform IaC and Docker containers for repeatable deployments.",
    ],
    metrics: [
      { label: "Tracking", value: "MLflow" },
      { label: "IaC", value: "Terraform" },
      { label: "Serving", value: "SageMaker" },
    ],
    tech: ["Python", "AWS SageMaker", "PyTorch", "Scikit-learn", "MLflow", "Terraform", "Docker", "GitHub Actions"],
    uiType: "cloud-ml",
  },
  {
    id: "yvr-airport-hackathon",
    index: "05",
    title: "YVR Airport Hackathon — Baggage & Waste AI",
    kicker: "Top 5 of 20 Teams · Computer Vision",
    category: "Computer Vision",
    role: "Computer Vision & ML Developer",
    description:
      "Collaborated in a 5-member team to build a custom YOLOv9 computer vision system for Vancouver International Airport (YVR) detecting unattended baggage, classifying terminal waste, and tracking real-time terminal occupancy.",
    features: [
      "Trained and customized YOLOv9 on domain datasets, improving detection accuracy and performance by 20%.",
      "Integrated 6-category waste classification (plastic, cardboard, glass, metal, biodegradable, paper) into the detection pipeline.",
      "Built an automated security alert system for unattended baggage and a live occupancy counter per terminal zone.",
      "Placed Top 5 out of 20 competing teams under tight hackathon deadlines.",
    ],
    metrics: [
      { label: "Placement", value: "Top 5 / 20" },
      { label: "Accuracy Lift", value: "+20%" },
      { label: "Model", value: "YOLOv9" },
    ],
    tech: ["Python", "YOLOv9", "PyTorch", "OpenCV", "Computer Vision", "Real-Time Alerts"],
    link: "https://github.com/gunjan-paladiya/YVR-Airport-Hackathon",
    github: "https://github.com/gunjan-paladiya/YVR-Airport-Hackathon",
    uiType: "yvr-vision",
  },
  {
    id: "transportation-deep-learning",
    index: "06",
    title: "Vancouver Smart Traffic & Transit DL",
    kicker: "YOLOv9c · SUMO · 3DQN Reinforcement Learning",
    category: "Computer Vision",
    role: "Deep Learning & Analytics Researcher",
    description:
      "Developed a smart traffic management solution for Downtown Vancouver combining real-time TomTom, TransLink GTFS, and Stats Canada data with YOLOv9c object detection and SUMO 3DQN reinforcement learning.",
    features: [
      "Achieved 95% real-time vehicle detection accuracy using YOLOv9c for vehicle counting, speed prediction, and ETA estimation.",
      "Simulated urban traffic in SUMO with a 3DQN reinforcement learning agent, cutting simulated congestion times by 30%.",
      "Analyzed TomTom density heat maps and TransLink GTFS data, improving congestion insights by 20% and transit prioritization by 15%.",
      "Integrated V2X emergency prioritization (+25% accuracy) and proposed GNN spatial modeling enhancements.",
    ],
    metrics: [
      { label: "Detection", value: "95% Acc" },
      { label: "Wait Time", value: "-30%" },
      { label: "RL Signal", value: "3DQN" },
    ],
    tech: ["Python", "PyTorch", "YOLOv9c", "SUMO", "3DQN RL", "V2X", "TomTom API", "GTFS"],
    link: "https://github.com/abidikshit/Yolov9-VancouverTrafficCongestion",
    github: "https://github.com/gunjan-paladiya/Yolov9-VancouverTrafficCongestion-",
    uiType: "vancouver-traffic",
  },
  {
    id: "text-classification-finetuning",
    index: "07",
    title: "Text Classification via AWD-LSTM Fine-Tuning",
    kicker: "NLP · Transfer Learning & Ensembles",
    category: "ML & Forecasting",
    role: "NLP & ML Developer",
    description:
      "Evaluated and integrated a fine-tuned AWD-LSTM language model with a Random Forest ensemble across 50K unstructured text records in PyTorch, reducing classification errors on noisy, imbalanced inputs.",
    features: [
      "Increased classification accuracy by ~7 percentage points, from 83.84% baseline to 90.53% with the fine-tuned ensemble.",
      "Extracted sequence embeddings from the transfer-learned AWD-LSTM model for downstream Random Forest classification.",
      "Benchmarked ensemble performance against single-model baselines on noisy, class-imbalanced text datasets.",
    ],
    metrics: [
      { label: "Accuracy", value: "90.53%" },
      { label: "Gain", value: "+6.69%" },
      { label: "Dataset", value: "50K Rows" },
    ],
    tech: ["Python", "PyTorch", "AWD-LSTM", "Transfer Learning", "Random Forest", "NLP"],
    uiType: "text-finetuning",
  },
  {
    id: "inventory-low-stock-alert",
    index: "08",
    title: "Inventory Low-Stock Alert System",
    kicker: "Workflow Automation · Slack & Email Escalation",
    category: "BI & Automation",
    role: "Automation & Python Developer",
    description:
      "Designed and scheduled an automated Python workflow inspecting Google Sheets stock counts twice daily against configurable reorder thresholds, triggering real-time Slack alerts and email escalations.",
    features: [
      "Polls Google Sheets inventory levels twice daily against configurable per-item reorder thresholds.",
      "Dispatches real-time Slack API alerts to kitchen managers when inventory drops below threshold.",
      "Triggers automated email escalation to the operations manager for unresolved critical alerts.",
      "Structured Sheet layout so non-technical staff manage reorder limits independently with zero code changes.",
    ],
    metrics: [
      { label: "Schedule", value: "2x Daily" },
      { label: "Alerts", value: "Slack + Email" },
      { label: "No-Code Ops", value: "100%" },
    ],
    tech: ["Python", "Google Sheets API", "Slack API", "Email Automation", "LangChain"],
    uiType: "inventory-alert",
  },
  {
    id: "canada-wildfire-analysis",
    index: "09",
    title: "Canada Wildfire Analysis & Thunder Watch AI",
    kicker: "2nd Place of 10 Teams · NEU Wildfire Hackathon",
    category: "AI & Agents",
    role: "Data Analyst & Solution Architect",
    description:
      "Analyzed historical Canadian wildfire trends, causal factors, and economic impact, and designed Thunder Watch — an AI-driven lightning detection and drone deployment concept alongside Silvanet gas-sensing prevention.",
    features: [
      "Identified Northwest Territories (18.91M acres) and Saskatchewan (15.97M acres) as top impacted regions, with lightning as the leading causal factor.",
      "Quantified BC's 60,000+ incidents ($119M damages) and Alberta's ~42,000 incidents, peaking May–July (62M+ hectares, 130K incidents).",
      "Designed Thunder Watch (AI lightning tracking + early drone dispatch) and Silvanet Wildfire Sensor (H2/CO ppm gas detection).",
      "Secured 2nd place out of 10 competing teams at Northeastern University's Canada Wildfire Hackathon.",
    ],
    metrics: [
      { label: "Placement", value: "2nd / 10" },
      { label: "Peak Burn", value: "62M+ ha" },
      { label: "BC Impact", value: "$119M" },
    ],
    tech: ["Python", "Statistical Analysis", "AI Sensor Design", "Geospatial Trends", "Data Storytelling"],
    uiType: "wildfire-ai",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-prompting-essentials",
    index: "01",
    title: "Google Prompting Essentials",
    issuer: "Google · Coursera",
    year: "Verified Credential",
    badge: "Google",
    link: "https://www.coursera.org/specializations/prompting-essentials-google",
  },
  {
    id: "ibm-data-analyst",
    index: "02",
    title: "IBM Data Analyst Professional Certificate",
    issuer: "IBM · Coursera",
    year: "Professional Certificate",
    badge: "IBM",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "Oct 2025 – Present",
    title: "Software Engineer – Data & AI",
    organization: "Softag Infotech",
    location: "India – Remote",
    description:
      "Programmed and maintained production Python services (LLMs, RAG pipelines, LangGraph) executing multi-step analytical workflows from prototype through cloud deployment.",
    highlights: [
      "Built reproducible data and ML pipelines across REST APIs, SQL databases, and cloud services with schema checks and structured run logs.",
      "Collaborated with engineering and business teams to resolve data mismatches, systematize shared data dictionaries & KPI definitions, and verify outputs before release.",
    ],
    type: "Work",
    tags: ["Python", "LangGraph", "RAG", "REST APIs", "SQL", "Data Governance"],
  },
  {
    year: "Sep 2022 – Mar 2024",
    title: "Master of Professional Studies in Analytics",
    organization: "Northeastern University",
    location: "Vancouver, BC",
    description:
      "Graduated with a 3.97/4.0 GPA. Coursework: Data Management & Big Data, Computer Networks, Enterprise Analytics, and Predictive Analytics.",
    highlights: [
      "2nd Place (of 10 teams) at NEU Canada Wildfire Hackathon; Top 5 (of 20 teams) at YVR Airport Hackathon.",
    ],
    type: "Education",
    tags: ["GPA 3.97/4.0", "Predictive Analytics", "Enterprise Analytics", "Big Data"],
  },
  {
    year: "Jul 2021 – Jul 2022",
    title: "Data Scientist",
    organization: "Exomoon Infotech",
    location: "India",
    description:
      "Engineered end-to-end ML models (Random Forest, XGBoost, neural networks) on AWS SageMaker, achieving a 9% revenue uplift and 15% gain in forecast accuracy.",
    highlights: [
      "Consolidated fragmented tables from SQL Server, Oracle, and Snowflake into unified Power BI & Tableau KPI dashboards, reducing recurring manual reporting by 30%.",
      "Forecasted operational and financial trends, detected time-series anomalies, and presented strategic recommendations to senior leadership.",
    ],
    type: "Work",
    tags: ["AWS SageMaker", "XGBoost", "Power BI", "Tableau", "Snowflake", "SQL Server"],
  },
  {
    year: "Jul 2020 – Jun 2021",
    title: "Data Analyst (Internship)",
    organization: "Exomoon Infotech",
    location: "India",
    description:
      "Audited relational SQL source tables and built Python analysis scripts, Power BI KPI dashboards, and automated Power Automate refresh workflows.",
    highlights: [
      "Resolved cross-system inconsistencies so downstream models and weekly reports utilized clean, reconciled numbers.",
      "Converted ad-hoc spreadsheets into repeatable visual tools and expedited weekly reporting cycles.",
    ],
    type: "Internship",
    tags: ["SQL", "Python", "Power BI", "Power Automate", "Data Validation"],
  },
  {
    year: "Jul 2017 – Jul 2021",
    title: "Bachelor of Engineering, Computer Engineering",
    organization: "Gujarat Technological University",
    location: "India",
    description:
      "Graduated with a 3.7/4.0 GPA. Coursework: Operating Systems, Database Systems, Object-Oriented Programming, and Computer Networks.",
    type: "Education",
    tags: ["GPA 3.7/4.0", "Database Systems", "OOP", "Computer Networks"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "01/06",
    number: "3+",
    suffix: "Years",
    label: "Data, Python & BI",
    caption: "Production Analytics & ML",
    detail:
      "3+ years building Python data services, executive KPI dashboards, and ML forecasting models across Canada and India.",
    logo: "PY/SQL",
  },
  {
    index: "02/06",
    number: "3.97",
    suffix: "/ 4.0",
    label: "Master's GPA",
    caption: "Northeastern University",
    detail:
      "Master of Professional Studies in Analytics in Vancouver, BC — specializing in Enterprise & Predictive Analytics.",
    logo: "NEU",
  },
  {
    index: "03/06",
    number: "2nd",
    suffix: "Place",
    label: "Canada Wildfire Hackathon",
    caption: "NEU · 10 Competing Teams",
    detail:
      "Designed Thunder Watch AI lightning tracking and analyzed 62M+ hectares of wildfire trends to earn runner-up honors.",
    logo: "WILDFIRE",
  },
  {
    index: "04/06",
    number: "Top 5",
    suffix: "/ 20",
    label: "YVR Airport Hackathon",
    caption: "YOLOv9 Computer Vision",
    detail:
      "Improved detection accuracy by 20% for unattended baggage security alerts and 6-class terminal waste sorting.",
    logo: "YVR",
  },
  {
    index: "05/06",
    number: "+15%",
    suffix: "Acc",
    label: "Forecast & Revenue Lift",
    caption: "AWS SageMaker ML",
    detail:
      "Achieved a 15% gain in forecast accuracy and 9% revenue uplift via Random Forest, XGBoost, and time-series models.",
    logo: "ML/AWS",
  },
  {
    index: "06/06",
    number: "30%",
    suffix: "Saved",
    label: "Manual Reporting Reduced",
    caption: "SQL · Snowflake · Power BI",
    detail:
      "Consolidated multi-system tables from SQL Server, Oracle, and Snowflake into unified, automated KPI dashboards.",
    logo: "BI/ETL",
  },
];
