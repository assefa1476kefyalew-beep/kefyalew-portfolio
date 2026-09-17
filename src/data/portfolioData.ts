import { Project, SkillCategory, EducationItem, ExperienceItem, Achievement } from '../types';
import profilePhoto from '../assets/photo.jpg';
import { DEFAULT_PHOTO_BASE64 } from '../utils/defaultPhoto';

export const PERSONAL_INFO = {
  name: "Kefyalew Assefa",
  title: "Computer Science Graduate | Software & Network Engineer",
  email: "assefakefyalew08@gmail.com",
  phone: "+251 989 936 514 / +251 955 526 514",
  phones: ["+251989936514", "+251955526514"],
  profileImage: profilePhoto || DEFAULT_PHOTO_BASE64 || "/photo.jpg",
  location: "Addis Ababa, Ethiopia",
  dob: "23/05/1999",
  github: "https://github.com/Kefyalew-08",
  linkedin: "https://linkedin.com/in/kefyalew-assefa-527784289/",
  facebook: "https://facebook.com/kefyalew.assefa",
  resumePdfUrl: "/Kefyalew_Assefa_CV.pdf",
  status: "Open for Roles: Software Development, Networking, Graphic Design, Database Administration, System Administration, Cyber Security, Data Analysis, Video Editing",
  availableRoles: [
    "Software Development",
    "Networking",
    "Graphic Design",
    "Database Administration",
    "System Administration",
    "Cyber Security",
    "Data Analysis",
    "Video Editing"
  ],
  bio: "I am a graduate of computer science with a strong academic background, I have developed a solid foundation in programming, networking, algorithms, database, and software engineering. I am eager to apply my knowledge and skills in a professional setting. My curious and analytical mindset drives me to tackle complex problems and contribute to innovative solutions. I am passionate about staying up-to-date with the latest industry trends and continuously expanding my expertise. I am excited about exploring diverse career opportunities that will allow me to grow, collaborate with talented professionals, and make a meaningful impact in the field of computer science and related fields.",
  stats: [
    { label: "Degree", value: "Bsc in CS", highlight: "GPA: 3.78 (Great Distinction)" },
    { label: "Experience", value: "InnovaTech Solution, Ethiotelecom & COOP", highlight: "Full-Stack & Systems" },
    { label: "Certificates", value: "6 Certified", highlight: "CISCO, Google, Meta, NYU" },
    { label: "Specialization", value: "Full-Stack Dev't & Networking", highlight: "DBs & Security" }
  ],
  typingRoles: [
    "Computer Science Graduate 🎓",
    "Full-Stack Web & Software Developer 💻",
    "Network & System Administrator 🌐",
    "Database & Cybersecurity Specialist 🛡️"
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Web & Frontend Development",
    iconName: "Layout",
    skills: [
      { name: "React", level: 92, experience: "3+ yrs", featured: true },
      { name: "JavaScript / TypeScript", level: 94, experience: "3+ yrs", featured: true },
      { name: "HTML5 & CSS3", level: 96, experience: "4 yrs", featured: true },
      { name: "Angular", level: 85, experience: "2 yrs", featured: true },
      { name: "Bootstrap & Tailwind CSS", level: 92, experience: "3 yrs" },
      { name: "jQuery", level: 88, experience: "3 yrs" }
    ]
  },
  {
    name: "Backend & Programming Languages",
    iconName: "Code2",
    skills: [
      { name: "Node.js", level: 90, experience: "3+ yrs", featured: true },
      { name: "Python", level: 90, experience: "3+ yrs", featured: true },
      { name: "Java", level: 88, experience: "3 yrs", featured: true },
      { name: "C++ & C#", level: 86, experience: "3 yrs", featured: true },
      { name: "PHP", level: 85, experience: "2+ yrs" }
    ]
  },
  {
    name: "Networking & System Administration",
    iconName: "Server",
    skills: [
      { name: "Routing & Switching", level: 92, experience: "Hands-on (COOP)", featured: true },
      { name: "Network Installation & Config", level: 94, experience: "Enterprise", featured: true },
      { name: "System & Network Security", level: 90, experience: "Certified (CISCO)", featured: true },
      { name: "Network Automation", level: 86, experience: "CISCO Coursera", featured: true },
      { name: "Linux / Server Management", level: 88, experience: "3 yrs" }
    ]
  },
  {
    name: "Database Management & Security",
    iconName: "BrainCircuit",
    skills: [
      { name: "MySQL", level: 92, experience: "3+ yrs", featured: true },
      { name: "Oracle Database", level: 88, experience: "2+ yrs", featured: true },
      { name: "Database Security & Access", level: 90, experience: "Certified", featured: true },
      { name: "Data Integrity & Validation", level: 94, experience: "Ethiotelecom (NID)" }
    ]
  }
];

export const SOFT_SKILLS: string[] = [
  "Good communication - written and oral skills",
  "Excellent conceptual and analytical skills",
  "Effective interpersonal skills",
  "Creativity & innovative problem solving",
  "Team work & collaborative execution",
  "Flexibility, adaptability & fast learner"
];

export const PROJECTS: Project[] = [
  {
    id: "telecom-portal",
    title: "Customer Identity & Subscription Management System",
    shortDescription: "Enterprise web application for subscriber registration, identity validation, and automated records synchronization with central telecommunications databases.",
    fullDescription: "Designed and built an enterprise-grade customer management system inspired by Ethiotelecom NID operations. Features automated data validation, approval/rejection workflows, fast search indexing, and real-time audit logging for millions of customer records.",
    category: "Full-Stack",
    tags: ["React", "Node.js", "MySQL", "JavaScript", "Express", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://github.com/Kefyalew-08",
    featured: true,
    highlights: [
      "Engineered secure customer verification and NID data ingestion pipeline",
      "Integrated relational MySQL schema with indexing for fast sub-50ms record queries",
      "Built responsive management dashboard with role-based access control (RBAC)"
    ],
    architecture: [
      "Frontend: React + Tailwind CSS + Vite",
      "Backend: Node.js & Express REST API",
      "Database: MySQL Relational Storage"
    ],
    demoType: "analytics"
  },
  {
    id: "bank-network-monitor",
    title: "Banking Branch Network & Routing Simulator",
    shortDescription: "Interactive network topology visualizer modeling branch switching, routing protocols, and transaction uptime telemetry.",
    fullDescription: "Inspired by hands-on engineering at Cooperative Bank of Oromia (COOP), this interactive simulator visualizes inter-branch network routing, switch configurations, packet transmission, and mobile banking transaction latency.",
    category: "Systems",
    tags: ["TypeScript", "React", "Networking", "Routing & Switching", "Canvas"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://github.com/Kefyalew-08",
    featured: true,
    highlights: [
      "Simulated packet routing, VLAN switching, and packet loss resilience across network nodes",
      "Built real-time telemetry gauges displaying transaction latency and network uptime",
      "Configured visual diagnostics for routing table updates and connection failures"
    ],
    architecture: [
      "Frontend: React + HTML5 Canvas network graphing engine",
      "Network Engine: Graph routing Dijkstra / shortest-path simulator"
    ],
    demoType: "graph"
  },
  {
    id: "cyber-scanner",
    title: "CyberShield - Threat Detection & Vulnerability Scanner",
    shortDescription: "Cybersecurity utility applying threat mitigation rules, network port auditing, and OWASP database vulnerability checks.",
    fullDescription: "Developed using knowledge from CISCO Network Security, Google Cybersecurity, and NYU Real-Time Cyber Threat Detection certifications. Analyzes network configurations, audits database queries for SQL injection, and generates remediation reports.",
    category: "AI & ML",
    tags: ["Python", "JavaScript", "Security", "Node.js", "MySQL", "React"],
    image: "https://images.unsplash.com/photo-1618401471353-b98aedd04e11?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://github.com/Kefyalew-08",
    featured: true,
    highlights: [
      "Automated security rules scanning for SQL injection and cross-site scripting vulnerabilities",
      "Generated instant compliance and threat mitigation scorecards",
      "Integrated secure password hashing and encryption protocols"
    ],
    architecture: [
      "Engine: Python / Node.js security analysis routines",
      "UI: React + Tailwind CSS dashboard"
    ],
    demoType: "code-scanner"
  },
  {
    id: "algoviz-cs",
    title: "CS Algorithms & Data Structures Visualizer",
    shortDescription: "Interactive educational visualizer for Sorting algorithms, Graph traversals (BFS/DFS), and Binary Search Trees.",
    fullDescription: "A hands-on algorithm visualizer implementing core Computer Science algorithms studied at Hawassa University. Includes step-by-step playback, complexity analysis (Big-O), and custom dataset generator.",
    category: "Algorithms",
    tags: ["JavaScript", "React", "Algorithms", "Data Structures", "CSS3"],
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://github.com/Kefyalew-08",
    featured: false,
    highlights: [
      "Interactive step-by-step playback of QuickSort, MergeSort, and Dijkstra algorithm",
      "Visual Big-O runtime comparison and element swap counter"
    ],
    demoType: "sorting"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "bsc-cs-hu",
    degree: "Bsc in Computer Science",
    field: "Computer Science",
    institution: "Hawassa University",
    location: "Hawassa, Ethiopia",
    period: "10/2020 – 07/2024",
    gpa: "3.78",
    coursework: [
      "Programming (C++, Java, Python)",
      "Data Structures & Algorithms",
      "Database Systems (MySQL, Oracle)",
      "Computer Networks & Protocols",
      "Software Engineering & System Design",
      "System & Network Administration",
      "Web Technologies (HTML5, CSS3, JS, PHP)",
      "Information & Network Security"
    ],
    achievements: [
      "Graduated with Great Distinction (GPA: 3.78)",
      "Strong academic background in programming, database systems, algorithms, and networking",
      "Selected for Employability Skill and Job Readiness Training (MasterCard Foundation & Hawassa University)"
    ]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "software-developer",
    role: "Software Developer",
    company: "InnovaTech Solutions",
    location: "Addis Ababa, Ethiopia",
    period: "21/05/2025 – 26/11/2025",
    type: "Full-Time",
    description: [
      "Engineered and maintained robust, responsive web and software applications using modern programming frameworks.",
      "Architected secure RESTful APIs, optimized database operations, and implemented core backend services.",
      "Collaborated on software lifecycle tasks including technical requirements, code reviews, debugging, and continuous delivery."
    ],
    technologies: ["React", "Node.js", "JavaScript / TypeScript", "Python", "MySQL", "REST APIs", "Git"]
  },
  {
    id: "ethiotelecom",
    role: "NID Specialist",
    company: "Ethiotelecom",
    location: "Ethiopia",
    period: "07.2024 – 03.2025",
    type: "Full-Time",
    description: [
      "Registered, approved or rejected customer identification data in central subscriber systems.",
      "Updated and corrected customer records ensuring high data integrity and consistency across enterprise databases.",
      "Uploaded and synchronized verified customer records to telecommunication management databases."
    ],
    technologies: ["Database Management", "Customer Data Systems", "Data Integrity & Validation", "System Administration"]
  },
  {
    id: "coop-bank",
    role: "Network & Systems Engineering Intern",
    company: "Cooperative Bank of Oromia (COOP)",
    location: "Ethiopia",
    period: "03.2024 – 06.2024",
    type: "Internship",
    description: [
      "Performed enterprise network installation, hardware configuration, switching, and routing across bank branch locations.",
      "Monitored transaction management workflows and supported core banking infrastructure stability.",
      "Supported mobile banking management platforms, troubleshooting connectivity issues and ensuring service uptime."
    ],
    technologies: ["Routing & Switching", "Network Installation", "Transaction Management", "Mobile Banking", "Network Security"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Network Security and Network Automation",
    issuer: "CISCO on Coursera",
    date: "Certified",
    description: "Comprehensive certification covering enterprise network security protocols, firewall routing, and automated network provisioning.",
    badge: "CISCO Certified"
  },
  {
    title: "Real-Time Cyber Threat Detection and Mitigation",
    issuer: "New York University (NYU) on Coursera",
    date: "Certified",
    description: "Specialized in proactive threat intelligence, real-time intrusion monitoring, incident containment, and cyber mitigation.",
    badge: "NYU Cyber"
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google on Coursera",
    date: "Certified",
    description: "Security ethics, network defense, threat modeling, SIEM tools, and core information assurance practices.",
    badge: "Google Certified"
  },
  {
    title: "Introduction to Back-End Development",
    issuer: "Meta on Coursera",
    date: "Certified",
    description: "Server architecture, relational database management, Python/Django/Node backend development, and REST APIs.",
    badge: "Meta Certified"
  },
  {
    title: "Dereja Academy Accelerator Program (DAAP)",
    issuer: "Dereja Academy",
    date: "Graduated",
    description: "Intensive professional leadership, communication, analytical problem-solving, and career acceleration program.",
    badge: "DAAP Graduate"
  },
  {
    title: "Employability Skill and Job Readiness Training",
    issuer: "Dereja Academy, MasterCard Foundation & Hawassa University",
    date: "Completed",
    description: "Workplace readiness, corporate communications, analytical problem solving, and technical execution.",
    badge: "MasterCard Fdn"
  }
];

export const CERTIFICATES_LIST = [
  {
    title: "Network Security and Network Automation",
    issuer: "CISCO on Coursera",
    link: "https://www.coursera.org/verify/GC5EYH739HNZ",
    code: "GC5EYH739HNZ"
  },
  {
    title: "Real-Time Cyber Threat Detection and Mitigation",
    issuer: "New York University on Coursera",
    link: "https://www.coursera.org/verify/ZUHTSQKSNRSL",
    code: "ZUHTSQKSNRSL"
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google on Coursera",
    link: "https://www.coursera.org/verify/33BT3RU3BMSC",
    code: "33BT3RU3BMSC"
  },
  {
    title: "Introduction to Back-End Development",
    issuer: "Meta on Coursera",
    link: "https://www.coursera.org/verify/5R9UHXXAFNUN",
    code: "5R9UHXXAFNUN"
  },
  {
    title: "Dereja Academy Accelerator Program (DAAP)",
    issuer: "Dereja Academy",
    link: "",
    code: "DAAP"
  },
  {
    title: "Employability Skill and Job Readiness Training",
    issuer: "Dereja Academy, MasterCard Foundation and Hawassa University",
    link: "",
    code: "DA-MCF-HU"
  }
];

