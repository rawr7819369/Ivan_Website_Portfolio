import { contact } from "./profile";

export type FaqEntry = { id: string; question: string; answer: string };

export const chatAssistant = {
  name: "Ivan's Portfolio Assistant",
  subtitle: "Automated FAQ Assistant",
};

export const chatWelcome = `Hello! Welcome to my portfolio!

I'm Ivan's virtual assistant. I can help you learn more about my background, education, technical skills, projects, and experience.

Select one of the frequently asked questions below to get started!`;

export const faqEntries: FaqEntry[] = [
  {
    id: "about",
    question: "Tell me about yourself.",
    answer: `Hello! I'm Lord Ivan Johannes B. Bautista, a Bachelor of Science in Information Technology student at the Technological Institute of the Philippines – Quezon City.

I have developed knowledge and experience through academic projects involving web development, mobile applications, database management, networking, and cybersecurity.

I enjoy learning about new technologies, solving technical problems, and continuously improving my skills.`,
  },
  {
    id: "skills",
    question: "What are your technical skills?",
    answer: `My technical skills cover several areas of Information Technology.

Programming:
- Intermediate: HTML, CSS, JavaScript, TypeScript, ReactJS, and PHP.
- Basic knowledge: C++, Java, Python, and React Native.

Database Management:
- MySQL, Oracle 19C, Oracle 10G, Supabase, MongoDB, and Firebase.

Development Tools:
- Figma, Visual Studio Code, Cursor, and GitHub.

Networking:
- Cisco Packet Tracer, network configuration, network troubleshooting, TCP/IP, IP addressing, and subnetting.

Cybersecurity:
- Red and blue teaming, IT troubleshooting, network security, penetration testing, and threat modeling.

Operating Systems:
- Kali Linux, Ubuntu, Debian, Windows, and macOS.`,
  },
  {
    id: "projects",
    question: "What projects have you developed?",
    answer: `I have participated in several academic and development projects, including:

1. T.I.Pro-File – OCR-Based Document Management and Archiving System.
2. Clinic Management System – Threat Modeling and Penetration Testing.
3. SDG 1 – Evaluating the Philippines' Progress Toward No Poverty.
4. Doughminant Pizza – E-Commerce Mobile Application.
5. Estilo – Filipino Apparel Website.
6. Soteria's Game Archives – E-Commerce Website.
7. Eudaemonia – AI-Powered Mental Wellness Assistant.
8. Impact of X Platform Changes on Multimedia Artists.

You can visit the Projects page to explore more details about each project!`,
  },
  {
    id: "education",
    question: "What is your educational background?",
    answer: `I'm currently pursuing a Bachelor of Science in Information Technology at the Technological Institute of the Philippines (T.I.P.) – Quezon City.

My academic background has allowed me to explore different areas of IT, including programming, software development, databases, networking, and cybersecurity.`,
  },
  {
    id: "security",
    question: "Do you have experience in cybersecurity?",
    answer: `Yes! I have participated in a cybersecurity academic project involving threat modeling and penetration testing.

For our Clinic Management System project, I developed the PHP/MySQL-based target website and performed attacker and defender activities.

The project involved testing:
- SQL Injection.
- Brute Force.
- Cross-Site Scripting (XSS).

I also implemented security patches and validated mitigation measures using Burp Suite and Kali Linux.`,
  },
  {
    id: "experience",
    question: "What experience and training do you have?",
    answer: `My resume lists experience with FASTRAC Pasada at the Technological Institute of the Philippines, from July to September 2026.

Seminars and training:
- Where Devices Connect: Exploring the World of IoT – December 5, 2026.
- Student Development Program – December 9, 2026.
- Basic Network Security and Fundamentals – January 8, 2026.
- Blockchain and Finance 101 Webinar – January 5, 2026.

Scholarships and recognition:
- QCYDO Economic Scholar, S.Y. 2024–2025 through S.Y. 2026–2027.
- Wadhwani Foundation entry, December 2026.`,
  },
  {
    id: "contact",
    question: "How can I contact you?",
    answer: `Thank you for your interest in connecting with me!

The fastest way to reach me is by email at ${contact.email}. You can also use the Contact section of this portfolio.

I'm open to professional opportunities, collaboration, and conversations about technology and software development.`,
  },
];
