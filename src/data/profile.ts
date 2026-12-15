import type { ShotImage } from "../design-system";

import doughminant01 from "../assets/doughminant-01.webp";
import doughminant02 from "../assets/doughminant-02.webp";
import doughminant03 from "../assets/doughminant-03.webp";
import doughminant04 from "../assets/doughminant-04.webp";
import doughminant05 from "../assets/doughminant-05.webp";
import estiloAdminDashboard from "../assets/estilo-admin-dashboard.webp";
import estiloDashboard from "../assets/estilo-dashboard.webp";
import estiloLogo from "../assets/estilo-logo.webp";
import eudaemoniaChat from "../assets/eudaemonia-chat.webp";
import eudaemoniaHome from "../assets/eudaemonia-home.webp";
import eudaemoniaMood from "../assets/eudaemonia-mood.webp";
import eudaemoniaRegister from "../assets/eudaemonia-register.webp";
import homesecAlerts from "../assets/homesec-alerts.webp";
import homesecCamera from "../assets/homesec-camera.webp";
import homesecHome from "../assets/homesec-home.webp";
import homesecLogin from "../assets/homesec-login.webp";
import medicoreDatabase from "../assets/medicore-database.webp";
import medicoreHome from "../assets/medicore-home.webp";
import medicoreReports from "../assets/medicore-reports.webp";
import sdg1 from "../assets/sdg-1.webp";
import soteriaAdmin from "../assets/soteria-admin.webp";
import soteriaArchive from "../assets/soteria-archive.webp";
import soteriaArchive2 from "../assets/soteria-archive-2.webp";
import tiproAdminDashboard from "../assets/tipro-admin-dashboard.webp";
import tiproOcrReview from "../assets/tipro-ocr-review.webp";
import tiproSignIn from "../assets/tipro-sign-in.webp";
import xPlatformSurvey from "../assets/x-platform-survey.webp";
import xPlatformWeka from "../assets/x-platform-weka.webp";

export const contact = {
  name: "Lord Ivan Johannes Bautista",
  shortName: "LJ Bautista",
  mark: "LJB",
  city: "Quezon City, Philippines",
  email: "qlijbbautista@tip.edu.ph",
  degree: "BS Information Technology",
  school: "Technological Institute of the Philippines",
  campus: "Quezon City",
};

export const tracks = [
  "All",
  "Web Development",
  "Mobile Development",
  "Cybersecurity",
  "IoT / Cloud Development",
  "Research and Data Analytics",
  "Artificial Intelligence",
] as const;

export type Track = Exclude<(typeof tracks)[number], "All">;

export type StudyKind = "scan" | "shield" | "chart" | "phone" | "apparel" | "archive" | "calm" | "survey";

export type Project = {
  slug: string;
  number: string;
  title: string;
  period: string;
  /** Projects-page discipline. */
  track: Track;
  study: StudyKind;
  /** Optional record fields shown when a project records them. */
  role?: string;
  institution?: string;
  projectType?: string;
  summary: string;
  /** Resume paragraph, verbatim. */
  description: string;
  /** Restated from the project's stated function — no new claims. */
  problem: string;
  objectives: string[];
  features: string[];
  /** Contribution lines, taken from the resume's role wording. */
  contributions: string[];
  technologies: string[];
  featured?: boolean;
  /**
   * Screenshots of the built project, in the order they should be read. The
   * first one is the card and hero image. Projects without them fall back to a
   * token-drawn study and say so.
   */
  shots?: ShotImage[];
};

export const projects: Project[] = [
  {
    slug: "tipro-file",
    number: "01",
    title: "T.I.Pro-File",
    period: "May 2026 – 2027",
    track: "Web Development",
    study: "scan",
    featured: true,
    summary: "An OCR document system for uploading, classifying, verifying, extracting text, and retrieving files.",
    description:
      "Collaborated in developing a web-based document management and archiving system using React, TypeScript, and Supabase. Contributed to implementing OCR-powered text extraction, document classification, uploading, management, verification, and retrieval.",
    problem:
      "Documents needed one web system for uploading, classification, verification, text extraction, and retrieval.",
    objectives: [
      "Build a web-based document management and archiving system.",
      "Implement OCR-powered text extraction and document classification.",
      "Support uploading, document management, verification, and retrieval.",
    ],
    features: [
      "OCR-powered text extraction",
      "Document classification",
      "Uploading and document management",
      "Document verification",
      "Document retrieval",
    ],
    contributions: [
      "Collaborated in developing the web-based document management and archiving system.",
      "Contributed to implementing OCR-powered text extraction, document classification, uploading, management, verification, and retrieval.",
    ],
    technologies: ["React", "TypeScript", "Supabase", "OCR"],
    shots: [
      {
        src: tiproAdminDashboard,
        alt: "T.I.Pro-File administration dashboard with a greeting, record status counts, a document status chart, and a list of pending approvals.",
        width: 1400,
        height: 624,
        label: "Admin dashboard",
      },
      {
        src: tiproOcrReview,
        alt: "OCR review workspace listing processed documents beside the extracted fields a staff member can correct.",
        width: 1400,
        height: 632,
        label: "OCR review",
      },
      {
        src: tiproSignIn,
        alt: "T.I.Pro-File sign-in screen, with the email and password form beside a brand panel describing secure institutional workflows.",
        width: 1169,
        height: 941,
        label: "Sign-in",
      },
    ],
  },
  {
    slug: "clinic-security",
    number: "02",
    title: "Clinic Management System",
    period: "October 2026",
    track: "Cybersecurity",
    study: "shield",
    featured: true,
    summary: "A PHP and MySQL clinic site used as the target for threat modeling and penetration testing.",
    description:
      "Developed the PHP/MySQL-based Clinic Management System used as the target website for cybersecurity testing. Performed attacker and defender activities by testing SQL injection, brute force, and cross-site scripting (XSS) vulnerabilities, implementing security patches, and validating mitigation measures using Burp Suite and Kali Linux.",
    problem:
      "A PHP/MySQL clinic system needed to be tested against common web vulnerabilities, patched, and its mitigations validated.",
    objectives: [
      "Develop the PHP/MySQL-based Clinic Management System used as the test target.",
      "Test SQL injection, brute force, and cross-site scripting (XSS) vulnerabilities.",
      "Implement security patches and validate mitigation measures with Burp Suite and Kali Linux.",
    ],
    features: [
      "PHP/MySQL clinic management system",
      "SQL injection testing",
      "Brute force testing",
      "Cross-site scripting (XSS) testing",
      "Security patching",
      "Mitigation validation",
    ],
    contributions: [
      "Developed the PHP/MySQL-based Clinic Management System.",
      "Performed attacker and defender activities across SQL injection, brute force, and XSS.",
      "Implemented security patches and validated mitigation measures using Burp Suite and Kali Linux.",
    ],
    technologies: ["PHP", "MySQL", "Burp Suite", "Kali Linux"],
    shots: [
      {
        src: medicoreHome,
        alt: "MediCore clinic homepage with a booking call to action, a next-available-slot card, and service figures such as specialist count and patient satisfaction.",
        width: 1400,
        height: 677,
        label: "Public site",
      },
      {
        src: medicoreReports,
        alt: "MediCore admin reports screen with appointment and billing summaries above a recent appointments table of patient, doctor, and status.",
        width: 1400,
        height: 746,
        label: "Admin reports",
      },
      {
        src: medicoreDatabase,
        alt: "phpMyAdmin table list for the clinic database: appointments, audit logs, billing, lab results, medical records, prescriptions, users, and vitals.",
        width: 1400,
        height: 529,
        label: "MySQL schema",
      },
    ],
  },
  {
    slug: "sdg-1",
    number: "03",
    title: "SDG 1: No Poverty",
    period: "December 2025",
    track: "Research and Data Analytics",
    study: "chart",
    summary: "A study of regional poverty patterns in the 2023 FIES dataset, using R.",
    description:
      "Analyzed the 2023 FIES dataset using R to identify regional poverty patterns in the Philippines’ progress toward SDG 1 (No Poverty). Applied machine learning, K-Means clustering, and Apriori association rule mining to identify key socioeconomic factors.",
    problem:
      "Regional poverty patterns in the 2023 FIES dataset needed to be identified to evaluate progress toward SDG 1.",
    objectives: [
      "Analyze the 2023 FIES dataset using R.",
      "Identify regional poverty patterns.",
      "Apply machine learning, K-Means clustering, and Apriori association rule mining to key socioeconomic factors.",
    ],
    features: [
      "2023 FIES dataset analysis in R",
      "Regional poverty pattern identification",
      "Machine learning",
      "K-Means clustering",
      "Apriori association rule mining",
    ],
    contributions: [
      "Analyzed the 2023 FIES dataset using R to identify regional poverty patterns.",
      "Applied machine learning, K-Means clustering, and Apriori association rule mining to identify key socioeconomic factors.",
    ],
    technologies: ["R", "K-Means", "Apriori"],
    shots: [
      {
        src: sdg1,
        alt: "Grouped bar chart titled Figure 2. Poverty Status by Region, comparing poor and non-poor household counts across 17 Philippine regions from the 2023 FIES.",
        width: 676,
        height: 418,
        label: "Figure 2 · Poverty by region",
      },
    ],
  },
  {
    slug: "doughminant",
    number: "04",
    title: "Doughminant Pizza",
    period: "December 2025",
    track: "Mobile Development",
    study: "phone",
    summary: "A React Native ordering app with accounts, orders, and live order tracking in Firebase.",
    description:
      "Collaborated in developing a React Native e-commerce mobile application for online pizza ordering. Contributed to Firebase integration, backend functionality, and cloud-based data management to support user accounts, orders, and real-time order tracking.",
    problem: "Online pizza ordering needed a mobile app with accounts, orders, and real-time order tracking.",
    objectives: [
      "Build a React Native e-commerce mobile application for online pizza ordering.",
      "Integrate Firebase for backend and cloud data management.",
      "Support user accounts, orders, and real-time order tracking.",
    ],
    features: [
      "React Native ordering app",
      "User accounts",
      "Order management",
      "Real-time order tracking",
      "Firebase cloud data",
    ],
    contributions: [
      "Collaborated in developing the React Native e-commerce mobile application.",
      "Contributed to Firebase integration, backend functionality, and cloud-based data management.",
    ],
    technologies: ["React Native", "Firebase"],
    shots: [
      { src: doughminant01, alt: "Doughminant Pizza sign-in screen with email and password fields, social sign-in buttons, and an Admin Access entry point.", width: 290, height: 681, label: "Sign-in" },
      { src: doughminant02, alt: "Doughminant Pizza home screen with a search field, delivery notice, food-type filters, and a featured restaurant card.", width: 324, height: 724, label: "Home" },
      { src: doughminant03, alt: "Order tracking screen listing placed, confirmed, preparing, ready for pickup, out for delivery, and delivered steps.", width: 316, height: 656, label: "Order tracking" },
      { src: doughminant04, alt: "Developers screen crediting the team, with each member's role, skills, and contact icons.", width: 314, height: 679, label: "Developers" },
      { src: doughminant05, alt: "Admin dashboard with order, revenue, active-user, and pending-order totals above a recent orders list.", width: 334, height: 691, label: "Admin dashboard" },
    ],
  },
  {
    slug: "estilo",
    number: "05",
    title: "Estilo",
    period: "October 2025",
    track: "Web Development",
    study: "apparel",
    featured: true,
    summary: "An e-commerce site for Filipino clothing brands, with catalog, accounts, cart, and checkout.",
    description:
      "Led the development of an e-commerce platform for Filipino clothing brands using HTML, CSS, JavaScript, and PHP, with MongoDB for database management. Contributed to frontend development and implemented core features, including product management, user accounts, shopping cart, and checkout.",
    problem:
      "Filipino clothing brands needed an e-commerce platform with product management, accounts, cart, and checkout.",
    objectives: [
      "Build an e-commerce platform for Filipino clothing brands.",
      "Implement product management, user accounts, shopping cart, and checkout.",
      "Use MongoDB for database management.",
    ],
    features: [
      "Product management",
      "User accounts",
      "Shopping cart",
      "Checkout",
      "MongoDB database",
    ],
    contributions: [
      "Led the development of the e-commerce platform.",
      "Contributed to frontend development and implemented product management, user accounts, shopping cart, and checkout.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MongoDB"],
    shots: [
      {
        src: estiloDashboard,
        alt: "Estilo storefront showing shop-by-category tiles above a latest-products grid with add-to-cart buttons.",
        width: 803,
        height: 470,
        label: "Storefront",
      },
      {
        src: estiloAdminDashboard,
        alt: "Estilo admin dashboard with order and revenue totals, product and user counts, and quick action buttons.",
        width: 766,
        height: 306,
        label: "Admin dashboard",
      },
      {
        src: estiloLogo,
        alt: "The Estilo wordmark, with a Philippine sun and stars in the brand's yellow, blue, and red.",
        width: 308,
        height: 185,
        label: "Brand mark",
        kind: "mark",
      },
    ],
  },
  {
    slug: "soteria",
    number: "06",
    title: "Soteria's Game Archives",
    period: "October 2025",
    track: "Web Development",
    study: "archive",
    summary: "An e-commerce and business website for a game archive, built with PHP and MySQL.",
    description:
      "Collaborated in building an e-commerce and business website using PHP for the front end and MySQL for the backend. Built responsive layouts, back-end functionality, and user-friendly features to improve accessibility and overall performance.",
    problem:
      "A game archive business needed an e-commerce and business website with responsive layouts and back-end functionality.",
    objectives: [
      "Build an e-commerce and business website with PHP and MySQL.",
      "Create responsive layouts.",
      "Add back-end functionality and user-friendly features to improve accessibility and performance.",
    ],
    features: [
      "E-commerce and business website",
      "PHP front end",
      "MySQL backend",
      "Responsive layouts",
      "User-friendly features for accessibility and performance",
    ],
    contributions: [
      "Collaborated in building the e-commerce and business website.",
      "Built responsive layouts, back-end functionality, and user-friendly features.",
    ],
    technologies: ["PHP", "MySQL"],
    shots: [
      {
        src: soteriaArchive,
        alt: "Soteria's Game Archive home page with a featured-games carousel and store branding.",
        width: 584,
        height: 332,
        label: "Game archive dashboard",
      },
      {
        src: soteriaArchive2,
        alt: "Soteria's Game Archive products page listing game covers in a grid.",
        width: 582,
        height: 327,
        label: "Products page",
      },
      {
        src: soteriaAdmin,
        alt: "Soteria's Game Archives admin view for product stocks, with an add-product form and per-item edit and delete controls.",
        width: 512,
        height: 292,
        label: "Admin view",
      },
    ],
  },
  {
    slug: "eudaemonia",
    number: "07",
    title: "Eudaemonia",
    period: "May 2025",
    track: "Artificial Intelligence",
    study: "calm",
    summary: "A React Native mental wellness app with mood tracking, breathing tools, and AI-powered support.",
    description:
      "Collaborated in developing a React Native mental wellness application featuring AI-powered emotional support, mood tracking, and self-care tools. Contributed to Figma UI prototyping, frontend development of breathing exercises, calming visuals, and positive affirmation screens, and project documentation.",
    problem: "A mental wellness app needed AI-powered emotional support, mood tracking, and self-care tools.",
    objectives: [
      "Build a React Native mental wellness application.",
      "Provide AI-powered emotional support, mood tracking, and self-care tools.",
      "Prototype the interface in Figma and implement breathing, calming, and affirmation screens.",
    ],
    features: [
      "AI-powered emotional support",
      "Mood tracking",
      "Self-care tools",
      "Breathing exercises",
      "Calming visuals",
      "Positive affirmation screens",
    ],
    contributions: [
      "Collaborated in developing the React Native mental wellness application.",
      "Contributed to Figma UI prototyping and frontend development of breathing exercises, calming visuals, and positive affirmation screens.",
      "Contributed to project documentation.",
    ],
    technologies: ["React Native", "Figma"],
    shots: [
      {
        src: eudaemoniaHome,
        alt: "Eudaemonia home screen greeting Jeongyeon with a mood input, a 100-day streak, and shortcuts for breathing exercise, positive affirmations, and calming visuals.",
        width: 317,
        height: 700,
        label: "Home",
      },
      {
        src: eudaemoniaChat,
        alt: "Eudaemonia chat screen showing a check-in where the user says they feel tired and the assistant replies with support.",
        width: 309,
        height: 683,
        label: "AI chat",
      },
      {
        src: eudaemoniaRegister,
        alt: "Eudaemonia registration form with name, birthdate, email, phone, and password fields above a list of password policies.",
        width: 310,
        height: 429,
        label: "Register",
      },
      {
        src: eudaemoniaMood,
        alt: "Eudaemonia home screen dimmed behind a prompt offering to enable face analysis for tracking emotions, with Yes and No buttons.",
        width: 308,
        height: 686,
        label: "Emotion check-in",
      },
    ],
  },
  {
    slug: "x-platform",
    number: "08",
    title: "X Platform and Multimedia Artists",
    period: "May 2025",
    track: "Research and Data Analytics",
    study: "survey",
    summary: "Survey research with 1,065 respondents on how changes to X affected multimedia artists.",
    description:
      "Conducted survey-based research involving 1,065 respondents to analyze how X platform changes affect multimedia artists’ engagement, posting behavior, and satisfaction. Applied regression, classification, association, and clustering using WEKA to identify trends and user behavior patterns.",
    problem:
      "The effect of X platform changes on multimedia artists’ engagement, posting behavior, and satisfaction needed to be measured.",
    objectives: [
      "Conduct survey-based research with 1,065 respondents.",
      "Analyze effects on engagement, posting behavior, and satisfaction.",
      "Apply regression, classification, association, and clustering using WEKA to identify trends and user behavior patterns.",
    ],
    features: [
      "Survey of 1,065 respondents",
      "Engagement analysis",
      "Posting behavior analysis",
      "Satisfaction analysis",
      "Regression, classification, association, and clustering in WEKA",
    ],
    contributions: [
      "Conducted survey-based research involving 1,065 respondents.",
      "Applied regression, classification, association, and clustering using WEKA to identify trends and user behavior patterns.",
    ],
    technologies: ["WEKA", "Survey"],
    shots: [
      {
        src: xPlatformSurvey,
        alt: "Pie chart titled What is your primary role as a user of X, breaking down 1,070 responses across visual artists, literary artists, cinematography, musicians, performing arts, craftsmen, and mixed or other media.",
        width: 635,
        height: 309,
        label: "Survey roles",
      },
      {
        src: xPlatformWeka,
        alt: "WEKA Classify output for a J48 decision tree, with a correctly classified summary, detailed accuracy by class, and a confusion matrix.",
        width: 792,
        height: 550,
        label: "WEKA classification",
      },
    ],
  },
  {
    slug: "homesec",
    number: "09",
    title: "HomeSec",
    period: "April 2026",
    track: "IoT / Cloud Development",
    study: "shield",
    role: "Backend / Cloud Developer",
    institution: "Technological Institute of the Philippines",
    projectType: "Academic Group Project",
    summary: "IoT Face Recognition Face Alarm System",
    description:
      "An IoT-based home security system integrating Raspberry Pi facial recognition with a Flutter mobile application and Firebase cloud services to detect unauthorized individuals and deliver real-time security alerts. Architecture: Raspberry Pi 4 + Camera → OpenCV Face Recognition → Firebase Cloud Services → Flutter Mobile Application.",
    problem:
      "Traditional home security systems often require manual CCTV monitoring and lack automated identity verification.",
    objectives: [
      "Connect Raspberry Pi facial recognition to Firebase cloud services and a Flutter mobile application.",
      "Detect authorized and unauthorized individuals and trigger automated alarms.",
      "Deliver real-time mobile alerts with captured images and security event logs.",
    ],
    features: [
      "Facial recognition of authorized and unauthorized individuals",
      "Automated alarm activation",
      "Real-time mobile security notifications",
      "Captured image storage and security activity logs",
      "Authorized face registration",
    ],
    contributions: [
      "Integrated Firebase Realtime Database for security event logs.",
      "Integrated Firebase Cloud Storage for captured images.",
      "Integrated Firebase Cloud Messaging for real-time notifications.",
      "Supported communication between the Raspberry Pi and Firebase cloud services.",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "face_recognition",
      "Raspberry Pi 4",
      "Flutter",
      "Dart",
      "Firebase Realtime Database",
      "Firebase Cloud Storage",
      "Firebase Cloud Messaging",
    ],
    shots: [
      {
        src: homesecHome,
        alt: "HomeSec mobile home screen greeting Aura with a face registration shortcut, alarm camera preview, secure mode control, and bottom navigation.",
        width: 276,
        height: 594,
        label: "Home",
      },
      {
        src: homesecCamera,
        alt: "HomeSec security camera screen showing live status, a connecting-to-camera preview, and a secure mode button.",
        width: 304,
        height: 655,
        label: "Security camera",
      },
      {
        src: homesecAlerts,
        alt: "HomeSec alerts screen for April 15, 2026, listing three unknown face alerts with timestamps.",
        width: 273,
        height: 594,
        label: "Alerts",
      },
      {
        src: homesecLogin,
        alt: "HomeSec login screen with the HomeSec Smart Security mark, email and password fields, login, and Google sign-in.",
        width: 278,
        height: 615,
        label: "Login",
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Programming",
    items: [
      "Intermediate: HTML, CSS, JavaScript, TypeScript, React, PHP",
      "Basic: C++, Java, Python, React Native",
    ],
  },
  {
    title: "Software",
    items: ["Figma", "Visual Studio Code", "Cursor", "GitHub"],
  },
  {
    title: "Databases",
    items: ["MySQL", "Oracle 19c", "Oracle 10g", "Supabase", "MongoDB", "Firebase"],
  },
  {
    title: "Networking",
    items: [
      "Cisco Packet Tracer",
      "Network configuration",
      "Network troubleshooting",
      "TCP/IP",
      "IP addressing",
      "Subnetting",
    ],
  },
  {
    title: "Security",
    items: [
      "Red and blue teaming",
      "IT troubleshooting",
      "Network security",
      "Penetration testing",
      "Threat modeling",
    ],
  },
  {
    title: "Operating systems",
    items: ["Kali Linux", "Ubuntu", "Debian", "Windows", "macOS"],
  },
  {
    title: "Practice",
    items: [
      "Teamwork",
      "Time management",
      "Communication",
      "Interpersonal skills",
      "Problem solving",
      "Generative AI",
      "Computer literate",
    ],
  },
];

export const experience = {
  title: "FASTRAC Pasada",
  organization: "Technological Institute of the Philippines",
  period: "July – September 2026",
};

export const seminars = [
  {
    title: "Blockchain and Finance 101",
    host: "Google Meet",
    date: "5 January 2026",
  },
  {
    title: "Basic Network Security and Fundamentals",
    host: "Google Meet",
    date: "8 January 2026",
  },
  {
    title: "Where Devices Connect: Exploring the World of IoT",
    host: "Technological Institute of the Philippines",
    date: "5 December 2026",
  },
  {
    title: "Student Development Program",
    host: "Technological Institute of the Philippines",
    date: "9 December 2026",
  },
];

export const achievements = [
  {
    title: "QCYDO Economic Scholar",
    detail: "S.Y. 2024–2025 to S.Y. 2026–2027",
  },
  {
    title: "Wadhwani Foundation",
    detail: "December 2026",
  },
];

/* --------------------------------------------------------------------------
   ABOUT PAGE
   Everything below is transcribed from the resume. Nothing here is inferred.
   -------------------------------------------------------------------------- */

export const objective =
  "To contribute to a team's goals by applying my IT knowledge, technical skills, and dedication to assigned responsibilities — and to keep improving through practical experience, new challenges, and careful work.";

export const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Technological Institute of the Philippines",
  campus: "Quezon City",
  status: "Current student",
};

export type SkillGroupData = { label?: string; items: string[] };
export type SkillCategoryData = { title: string; groups: SkillGroupData[] };

export const skillMatrix: SkillCategoryData[] = [
  {
    title: "Programming and Development",
    groups: [
      { label: "Intermediate", items: ["HTML", "CSS", "JavaScript", "TypeScript", "ReactJS", "PHP"] },
      { label: "Basic", items: ["C++", "Java", "Python", "React Native"] },
    ],
  },
  {
    title: "Database Management",
    groups: [{ items: ["MySQL", "Oracle 19C", "Oracle 10G", "Supabase", "MongoDB", "Firebase"] }],
  },
  {
    title: "Software Applications",
    groups: [{ items: ["Figma", "Visual Studio Code", "Cursor", "GitHub"] }],
  },
  {
    title: "Networking",
    groups: [
      {
        items: [
          "Cisco Packet Tracer",
          "Network configuration",
          "Network troubleshooting",
          "TCP/IP",
          "IP addressing",
          "Subnetting",
        ],
      },
    ],
  },
  {
    title: "Cybersecurity",
    groups: [
      {
        items: [
          "Red and blue teaming",
          "IT troubleshooting",
          "Network security",
          "Penetration testing",
          "Threat modeling",
        ],
      },
    ],
  },
  {
    title: "Operating Systems",
    groups: [{ items: ["Kali Linux", "Ubuntu", "Debian", "Windows", "macOS"] }],
  },
];

export const softSkills = [
  "Teamwork",
  "Time management",
  "Computer literate",
  "Interpersonal skills",
  "Problem solving",
  "Generative AI",
  "Good communication",
];

/* Domains drawn only from the projects above, used as interest markers. */
export const interestAreas = [
  "Web systems",
  "Mobile applications",
  "Data and research",
  "Security testing",
  "Interface prototyping",
];
