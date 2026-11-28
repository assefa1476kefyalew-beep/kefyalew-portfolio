import { Project, SkillCategory, EducationItem, ExperienceItem, Achievement } from '../types';
import profilePhoto from '../assets/photo.jpg';
import { DEFAULT_PHOTO_BASE64 } from '../utils/defaultPhoto';

export const PERSONAL_INFO = {
  name: "Kefyalew Assefa",
  title: "Full-Stack Developer • Computer Scientist",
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
    { label: "Certificates", value: "6 Certified", highlight: "CISCO, Google, Meta" },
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
      { name: "React", level: 84, experience: "1+ yrs", featured: true },
      { name: "JavaScript / TypeScript", level: 85, experience: "1+ yrs", featured: true },
      { name: "HTML5 & CSS3", level: 83, experience: "1+ yrs", featured: true },
      { name: "Angular", level: 74, experience: "1+ yrs", featured: true },
      { name: "Bootstrap & Tailwind CSS", level: 81, experience: "1+ yrs" },
      { name: "jQuery", level: 76, experience: "1+ yrs" }
    ]
  },
  {
    name: "Backend & Programming Languages",
    iconName: "Code2",
    skills: [
      { name: "Node.js", level: 82, experience: "1+ yrs", featured: true },
      { name: "Python", level: 80, experience: "1+ yrs", featured: true },
      { name: "Java", level: 78, experience: "1+ yrs", featured: true },
      { name: "C++ & C#", level: 75, experience: "1+ yrs", featured: true },
      { name: "PHP", level: 72, experience: "1+ yrs" },
      { name: "R", level: 74, experience: "1+ yrs" }
    ]
  },
  {
    name: "Networking & System Administration",
    iconName: "Server",
    skills: [
      { name: "Routing & Switching", level: 79, experience: "Hands-on (COOP)", featured: true },
      { name: "Network Installation & Config", level: 85, experience: "Enterprise", featured: true },
      { name: "System & Network Security", level: 77, experience: "Certified (CISCO)", featured: true },
      { name: "Network Automation", level: 71, experience: "CISCO Coursera", featured: true },
      { name: "Linux / Server Management", level: 73, experience: "1+ yrs" }
    ]
  },
  {
    name: "Database Management & Security",
    iconName: "BrainCircuit",
    skills: [
      { name: "MySQL", level: 81, experience: "1+ yrs", featured: true },
      { name: "Oracle Database", level: 70, experience: "1+ yrs", featured: true },
      { name: "Database Security & Access", level: 74, experience: "Certified", featured: true },
      { name: "Data Integrity & Validation", level: 84, experience: "Ethiotelecom (NID)" }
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
    id: "hu-student-clearance",
    title: "Hawassa University Student Clearance System",
    shortDescription: "Centralized full-stack clearance management web portal automating student graduation approvals, department checkouts, and digital clearance certificates.",
    fullDescription: "Designed and engineered an automated student clearance management system for Hawassa University. The platform digitizes paper-based graduation and semester exit procedures, providing synchronized clearance workflows across academic departments, university library, dormitory proctor, sports office, finance, and the registrar. Includes automated hold detection, fee reconciliation, role-based departmental approval dashboards, and tamper-resistant digital clearance certificates.",
    category: "Full-Stack",
    tags: ["PHP", "MySQL", "JavaScript", "HTML5/CSS3", "Bootstrap / Tailwind", "Apache", "RBAC"],
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://huscs.vercel.app/",
    featured: true,
    highlights: [
      "Automated multi-department approval pipelines across Library, Registrar, Proctor, and Department heads",
      "Designed normalized relational MySQL database ensuring transaction integrity and fast student status lookups",
      "Implemented Role-Based Access Control (RBAC) protecting sensitive academic, financial, and student records"
    ],
    architecture: [
      "Frontend: Responsive Student & Department Portal (JavaScript, HTML5/CSS3, Tailwind)",
      "Backend: RESTful API Controllers & Clearance Workflow Engine (PHP / Node.js)",
      "Database: Relational MySQL Database with Transaction Auditing & Foreign Keys"
    ]
  },
  {
    id: "yene-tena-clinic",
    title: "የኔ ጤና (YeneTena) Clinic — Healthcare & Telehealth Portal",
    shortDescription: "Modern full-stack clinical management, secure appointment booking, encrypted telehealth consultations, payment portal, and patient metrics platform.",
    fullDescription: "Designed and engineered the የኔ ጤና (YeneTena) Clinic web platform for modern clinical management and patient care. Features secure appointment scheduling, encrypted telehealth video consultations, an integrated payment portal, electronic patient metrics tracking, and role-based healthcare provider workflows.",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Telehealth", "Payments"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://yenetenaclinic.vercel.app/",
    featured: true,
    highlights: [
      "Built secure patient appointment booking and clinical scheduling workflows",
      "Integrated encrypted telehealth consultation and digital payment portal modules",
      "Engineered real-time patient metrics dashboard with responsive multi-device UI"
    ],
    architecture: [
      "Frontend: React, TypeScript & Tailwind CSS responsive clinical portal",
      "Backend: Secure RESTful API services for appointments, telehealth & billing",
      "Security: Encrypted consultation channels & role-based patient data access"
    ]
  },
  {
    id: "amakc-reporting",
    title: "AMAKC — Addis MESOB Operational Reporting System",
    shortDescription: "Full-stack operational shift reporting, service catalog, automated alerts, and consolidated analytics platform for Addis MESOB Akaki Kality Center.",
    fullDescription: "Engineered a full-stack operational reporting and analytics platform for Modern Ethiopian Services for Organized Benefits (MESOB) — Addis MESOB Akaki Kality Center. Supports structured Day (2:30 LT – 11:30 LT) and Night (11:30 LT – 1:30 LT) shift reporting, service catalog tracking, automated operational alerts, and consolidated performance analytics.",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Analytics", "Shift Reporting"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://amakcrs.vercel.app",
    featured: true,
    highlights: [
      "Engineered structured Day and Night shift operational reporting workflows",
      "Built centralized service catalog tracking and automated operational alerts",
      "Implemented consolidated analytics dashboards for real-time center metrics"
    ],
    architecture: [
      "Frontend: React, TypeScript, Vite & Tailwind CSS dashboard",
      "Backend: Operational reporting APIs and automated alert triggers",
      "Analytics: Consolidated Day & Night shift metrics aggregation"
    ]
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
    id: "human-disease-detection",
    title: "Human Disease Detection System",
    shortDescription: "Machine learning diagnostic system analyzing clinical indicators, patient symptoms, and healthcare datasets to detect and classify diseases early.",
    fullDescription: "An intelligent healthcare machine learning diagnostic system designed to assist in early disease identification and clinical symptom evaluation. Leverages supervised learning classifiers (Random Forest, Support Vector Machines, XGBoost, and Logistic Regression) trained on patient diagnostic markers to predict conditions such as diabetes, cardiovascular disease, liver ailments, and kidney disorders. Features automated clinical data preprocessing, feature normalization, missing value imputation, class imbalance resolution via SMOTE, and probabilistic risk profiling.",
    category: "AI & ML",
    tags: ["Python", "Machine Learning", "Scikit-Learn", "TensorFlow", "Pandas", "NumPy", "FastAPI / Flask", "Healthcare AI"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000",
    githubUrl: "https://github.com/Kefyalew-08",
    liveUrl: "https://github.com/Kefyalew-08",
    featured: true,
    highlights: [
      "Trained and evaluated multi-class classification models achieving high diagnostic accuracy and ROC-AUC scores across clinical datasets",
      "Built resilient preprocessing pipelines with feature scaling, cross-validation, and class imbalance handling (SMOTE)",
      "Engineered an intuitive symptom and biomarker evaluator providing probabilistic disease risk ratings and diagnostic breakdowns"
    ],
    architecture: [
      "ML Core: Python, Scikit-Learn, TensorFlow with hyperparameter optimization",
      "API Layer: RESTful prediction endpoints for real-time symptom evaluation",
      "Interface: Clean clinical dashboard with risk gauges and metric summaries"
    ]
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
      "Programming (C++, Java, Python, C#, R)",
      "Data Structures & Algorithms",
      "Database Systems (MySQL, Oracle)",
      "Computer Networks & Protocols",
      "Software Engineering & System Design",
      "System & Network Administration",
      "Web Technologies (HTML5, CSS3, PHP, Node.js, React, Angular, Bootstrap)",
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
    id: "addis-mesob",
    role: "Software Admin",
    company: "Addis MESOB",
    location: "Addis Ababa, Ethiopia",
    period: "03.2026 - present",
    type: "Full-Time",
    description: [
      "Administrating the softwares."
    ],
    technologies: ["Software Administration", "System Monitoring", "Application Maintenance"]
  },
  {
    id: "innova-tech",
    role: "Software developer",
    company: "Innova Tech Solution",
    location: "Addis Ababa, Ethiopia",
    period: "05.2025 - 11.2025",
    type: "Full-Time",
    description: [
      "Software Development"
    ],
    technologies: ["React", "JavaScript", "Node.js", "Python", "Web Development"]
  },
  {
    id: "ethiotelecom",
    role: "NID",
    company: "Ethiotelecom",
    location: "Ethiopia",
    period: "07.2024 - 03.2025",
    type: "Full-Time",
    description: [
      "Register, Approve or Reject, Update and Correct customer data and Upload customer data to the system."
    ],
    technologies: ["Customer Data", "Database Management", "System Administration", "NID Verification"]
  },
  {
    id: "coop-bank",
    role: "Internship",
    company: "Cooperative Bank of Oromia(COOP)",
    location: "Ethiopia",
    period: "03.2024 - 06.2024",
    type: "Internship",
    description: [
      "Network Installation, Switching and Routing, Transaction Management and Mobile Banking Management"
    ],
    technologies: ["Network Installation", "Switching & Routing", "Transaction Management", "Mobile Banking"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Hawassa University award for Great Distinction",
    issuer: "Hawassa University",
    date: "07/2024",
    description: "Awarded for exceptional academic achievement with a cumulative GPA of 3.78 in Computer Science.",
    badge: "Great Distinction"
  },
  {
    title: "All 5 million Ethiopian Coders",
    issuer: "Ministry of Innovation and Technology",
    date: "Certified",
    description: "Successfully completed the national 5 Million Ethiopian Coders initiative in programming and digital innovation.",
    badge: "5M Coders"
  },
  {
    title: "Network Security and Network Automation",
    issuer: "CISCO on Coursera",
    date: "Certified",
    description: "Enterprise network security protocols, firewall routing, and automated network provisioning.",
    badge: "CISCO Certified"
  },
  {
    title: "Dereja Academy Accelerator Program (DAAP)",
    issuer: "Dereja Academy",
    date: "Graduated",
    description: "Professional workplace skills, leadership, and technical career acceleration.",
    badge: "DAAP Graduate"
  },
  {
    title: "Employability Skill and Job Readiness Training",
    issuer: "Dereja academy, MasterCard Foundation and Hawassa University",
    date: "Completed",
    description: "Corporate communication, collaborative project management, and job readiness training.",
    badge: "MasterCard Fdn"
  },
  {
    title: "Real-Time Cyber Threat Detection and Mitigation",
    issuer: "New York University on Coursera",
    date: "Certified",
    description: "Intrusion detection systems, threat analysis, real-time cyber mitigation.",
    badge: "Cyber Defense"
  }
];

export const CERTIFICATES_LIST = [
  {
    title: "Hawassa University award for Great Distiniction.",
    issuer: "Hawassa University",
    link: "",
    code: "HU-DISTINCTION"
  },
  {
    title: "All 5 million Ethiopian Coders .",
    issuer: "5 Million Ethiopian Coders Initiative",
    link: "",
    code: "5M-ETHIOPIA"
  },
  {
    title: "Network Security and Network Automation Prepared by CISCO on Coursera,",
    issuer: "CISCO on Coursera",
    link: "https://www.coursera.org/verify/GC5EYH739HNZ",
    code: "GC5EYH739HNZ"
  },
  {
    title: "Dereja Academy Accelerator Program(DAAP) by Dereja Academy.",
    issuer: "Dereja Academy",
    link: "",
    code: "DAAP"
  },
  {
    title: "Employability Skill and Job Readiness Training by Dereja academy, MasterCard Foundation and Hawassa University.",
    issuer: "Dereja academy, MasterCard Foundation and Hawassa University",
    link: "",
    code: "DA-MCF-HU"
  },
  {
    title: "Real-Time Cyber Threat Detection and Mitigation Prepared by New York University on Coursera,",
    issuer: "New York University on Coursera",
    link: "https://www.coursera.org/verify/ZUHTSQKSNRSL",
    code: "ZUHTSQKSNRSL"
  },
  {
    title: "Foundations of Cybersecurity Prepared by Google on Coursera,",
    issuer: "Google on Coursera",
    link: "https://www.coursera.org/verify/33BT3RU3BMSC",
    code: "33BT3RU3BMSC"
  },
  {
    title: "Introduction to Back-End Development Prepared by Meta on Coursera,",
    issuer: "Meta on Coursera",
    link: "https://www.coursera.org/verify/5R9UHXXAFNUN",
    code: "5R9UHXXAFNUN"
  },
  {
    title: "The Nature of Data and Relational Database Design Prepared by University of California on coursera,",
    issuer: "University of California on coursera",
    link: "https://coursera.org/verify/DUW4GK2ZBREK",
    code: "DUW4GK2ZBREK"
  },
  {
    title: "The Bits and Bytes of Computer Networking Prepared by Google on coursera,",
    issuer: "Google on coursera",
    link: "https://coursera.org/verify/USXY9SUEYDJS",
    code: "USXY9SUEYDJS"
  }
];

