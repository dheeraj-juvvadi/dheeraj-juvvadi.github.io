/* ==========================================================================
   Dheeraj Chandra — Portfolio data
   Quiet · editorial · No vanity metrics.
   ========================================================================== */

const PROFILE = {
  name: "Dheeraj Chandra",
  firstName: "Dheeraj",
  initials: "DC",
  role: "Software Engineer",
  focus: "ML systems · full-stack web",
  intro:
    "I'm Dheeraj, a software engineer in Chennai. I build ML-backed tools, dashboards, and web apps where the hard part is usually making messy data useful.",
  intro2:
    "Computer Science student at SRMIST. Most of my work sits between Python, product interfaces, and systems that need to be explainable when something breaks.",
  location: "Chennai, IN",
  email: "dheerajchndra@gmail.com",
  github: "https://github.com/dheeraj-juvvadi",
  linkedin: "https://linkedin.com/in/dheeraj-juvvadi",
  leetcode: "https://leetcode.com/dheeraj-juvvadi",
  availability: "Open to internships, freelance builds, and engineering collaborations",
};

const ABOUT = [
  "I like projects where the output has to be useful, not just technically interesting: anomaly flags an operator can trust, dashboards that make the next step obvious, and interfaces that stay out of the way.",
  "Recently that has meant flight telemetry, accident-severity models, medical inventory workflows, and a few experiments with 3D data visualisation. I usually start with the data path first, then design the interface around the decisions it needs to support.",
];

const PROJECTS = [
  {
    name: "Avionics Anomaly Detection",
    year: "2026",
    blurb:
      "Flight-telemetry anomaly detection with model output checked against deterministic safety rules before the system suggests an action.",
    stack: ["Python", "Spark", "FastAPI", "Docker"],
    repo: "https://github.com/dheeraj-juvvadi/flight-anomaly-detection",
    live: null,
  },
  {
    name: "Accident Detection & Analysis",
    year: "2025",
    blurb:
      "Incident detection pipeline combining YOLO vision, text classification, and tabular signals to rank severity and make the raw inputs easier to inspect.",
    stack: ["Python", "YOLOv8", "XGBoost", "NLP"],
    repo: "https://github.com/dheeraj-juvvadi/traffic-incident-detection",
    live: null,
  },
  {
    name: "MedInv",
    year: "2025",
    blurb:
      "Medical inventory and patient-management app covering stock, orders, expiry alerts, logs, and role-based access. Built to be usable on busy screens, not just pretty screenshots.",
    stack: ["Next.js", "TypeScript", "MySQL"],
    repo: "https://github.com/dheeraj-juvvadi/MedInv",
    live: "https://medinv.vercel.app",
  },
  {
    name: "Multicloud Analytics",
    year: "2025",
    blurb:
      "React and Node dashboard pulling from BigQuery, Azure Storage, and Gemini-backed summaries so cross-cloud data can be compared from one place.",
    stack: ["React", "Node.js", "BigQuery", "Azure", "Gemini"],
    repo: "https://github.com/dheeraj-juvvadi/multicloud-analytics-dashboard",
    live: null,
  },
  {
    name: "Climate Globe",
    year: "2025",
    blurb:
      "Three.js climate globe for exploring temperature, CO2, and sea-level changes by region and decade, with short AI-generated explanations.",
    stack: ["TypeScript", "Three.js", "Gemini"],
    repo: "https://github.com/dheeraj-juvvadi/climate-globe-visualizer",
    live: null,
  },
  {
    name: "Automotive Parts Detection",
    year: "2025",
    blurb:
      "YOLOv8 detector for 49 automotive components, paired with a Flask dashboard and natural-language part matching for quicker lookup.",
    stack: ["Python", "YOLOv8", "Flask", "3D"],
    repo: "https://github.com/dheeraj-juvvadi/automotive-parts-detection",
    live: null,
  },
];

const EXPERIENCE = [
  {
    role: "Frontend Developer",
    org: "Ashoka Yamaha",
    period: "2026",
    detail:
      "Worked on responsive frontend features, production UI fixes, and component performance alongside design and backend teams.",
  },
  {
    role: "Undergraduate Researcher",
    org: "SRMIST",
    period: "2025",
    detail:
      "Worked on multi-source accident-data integration and severity prediction, from ingestion through model output and visual review.",
  },
];

const STACK = {
  Languages: ["Python", "C++", "SQL", "JavaScript", "TypeScript"],
  "ML / Data": ["YOLOv8", "XGBoost", "Spark", "Gemini AI", "BigQuery"],
  Web: ["React", "Next.js", "Node.js", "Flask", "FastAPI"],
  Infra: ["AWS", "GCP", "Azure", "MySQL", "Docker", "Git"],
};

window.PORTFOLIO = { PROFILE, ABOUT, PROJECTS, EXPERIENCE, STACK };
