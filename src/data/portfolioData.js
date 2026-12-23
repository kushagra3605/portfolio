export const personalInfo = {
  name: "Kushagra Gautam",
  role: "Computer Science Student",
  tagline: "Building intelligent solutions, one chapter at a time.",

  email: "kushagra3605guatam@gmail.com",

  github: "https://github.com/kushagra3605",

  linkedin: "https://www.linkedin.com/in/kushagra-gautam-21bb30240",
};

export const skillCategories = [
  {
    category: "Programming",
    skills: [
      "Java",
      "Python",
      "C",
      "C++",
      "JavaScript",
      "Visual Basic",
    ],
  },

  {
    category: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },

  {
    category: "Tools & Systems",
    skills: ["Linux", "Git", "GitHub", "Microsoft 365", "VS Code"],
  },

  {
    category: "Creative",
    skills: ["Graphic Design", "Digital Sketching"],
  },
];

export const projects = [
  {
    id: "01",
    title: "AgentPay",
    achievement: "1st Prize — Google Cloud Hackathon at SGSU, Bhopal",
    summary:
      "A simulated UPI vault dashboard for managing agents, payments, policies, and approvals.",
    github: "https://github.com/17NitinRaj06/AgentPay",

    description: [
      "Collaborated on the hackathon project and contributed to the frontend dashboard.",
      "Built responsive screens for payments, approvals, policies, agents, audit logs, and top-ups.",
      "Implemented accessible interactions and clear simulated-settlement states.",
    ],

    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Firebase",
    ],

    type: "FinTech & Web Development",
  },

  {
    id: "02",
    title: "AI Crop Advisory System",
    achievement: "3rd Prize — Sustainable Development Innovation Project",
    summary: "AI-powered soil analysis and personalized crop guidance.",
    github: "https://github.com/kushagra3605/crop-advisory-system",

    description: [
      "Built a CNN-based soil classification model using TensorFlow and Keras.",
      "Integrated live weather data with an AI language model.",
      "Generated personalized crop advisories from detected soil types.",
    ],

    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "OpenWeather API",
      "LLaMA 3.1",
    ],

    type: "AI & Machine Learning",
  },

  {
    id: "03",
    title: "AI Spend Ledger",
    summary:
      "A private tracker for monitoring AI subscriptions, renewals, and recurring costs.",
    github: "https://github.com/kushagra3605/ai-spend-ledeger",

    description: [
      "Built a lightweight subscription tracker with monthly and yearly spending summaries.",
      "Visualized spending by category, renewal dates, and costs for idle tools.",
      "Added subscription management and CSV export, with data kept locally in the browser.",
    ],

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "LocalStorage",
      "CSV",
    ],

    type: "Web Development",
  },

  {
    id: "04",
    title: "CertFlow",
    summary:
      "A browser-based certificate generator with bulk downloads and email delivery.",
    github: "https://github.com/kushagra3605/CertFlow",

    description: [
      "Designed personalized certificates using an image template and imported Excel or CSV data.",
      "Customized typography and per-recipient layouts, then exported certificates individually or as a ZIP.",
      "Delivered certificates in bulk by email through configurable SMTP.",
    ],

    technologies: [
      "JavaScript",
      "HTML5 Canvas",
      "CSS",
      "SheetJS",
      "JSZip",
      "Node.js",
      "Express",
      "Nodemailer",
    ],

    type: "Web Development",
  },

  {
    id: "05",
    title: "QR Attendance & Verification System",
    summary: "A browser-based QR solution for secure attendance tracking.",
    github:
      "https://github.com/kushagra3605/QR-Based-Student-Attendance-Verification-System.git",

    description: [
      "Built a browser-based QR Code Attendance and Verification System.",
      "Added unique QR generation and password-protected admin modules.",
      "Enabled real-time camera-based attendance verification.",
    ],

    technologies: [
      "HTML5",
      "CSS",
      "JavaScript",
      "QRCode.js",
      "LocalStorage",
    ],

    type: "Web Development",
  },

  {
    id: "06",
    title: "Memory Lane",
    summary:
      "A digital scrapbook for creating and exploring personal memories on a visual timeline.",
    github: "https://github.com/kushagra3605/memory-lane",

    description: [
      "Built a responsive scrapbook with a year-grouped timeline and Polaroid-style memory cards.",
      "Added memory creation, editing, photo uploads, search, category filters, and sorting.",
      "Stored memories privately in the browser using LocalStorage, with client-side image resizing.",
    ],

    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "LocalStorage",
      "FileReader API",
      "Canvas API",
    ],

    type: "Web Development",
  },
];

export const journey = [
  {
    year: "2024",
    title: "The Beginning",
    description: "Started exploring the world of Computer Science and programming.",
  },

  {
    year: "2025",
    title: "Leveling Up",
    description:
      "Expanded my skills in web development, programming, Linux and creative design.",
  },

  {
    year: "2026",
    title: "Building Missions",
    description:
      "Developing practical projects and creating intelligent solutions using modern technologies.",
  },

  {
    year: "NEXT",
    title: "The Next Chapter",
    description:
      "Continuing to learn, build, experiment and grow as a developer.",
  },
];