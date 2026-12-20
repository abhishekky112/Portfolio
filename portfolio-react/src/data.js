export const profile = {
  name: "Abhishekkumar Yadav",
  firstName: "Abhishekkumar",
  lastName: "Yadav",
  initials: "AY",
  headline: "Software Engineer building crisp interfaces, geospatial 3D maps & scalable full-stack apps.",
  location: "Vashi, Navi Mumbai - 400703, India",
  shortLocation: "Vashi, Navi Mumbai",
  coordinates: "19.0771° N, 72.9986° E",
  email: "abhishekky1058@gmail.com",
  phone: "+91 7977186659",
  phoneHref: "tel:+917977186659",
  github: "https://github.com/abhishekky112",
  linkedin: "https://linkedin.com/in/abhishekkumar-yadav15082004",
  resumeUrl: "/images/Abhishek_Yadav_Resume.pdf",
  resumeFileName: "Abhishek_Yadav_Resume.pdf",
  photoUrl: "/images/profile.jpg",
  currentRole: "Software Engineer",
  currentCompany: "Ornet Technology",
  summary:
    "Software Engineer with strong fundamentals in full-stack web development, data structures, and algorithms. Currently working at Ornet Technology, building React.js applications including geospatial 3D map visualizations and business dashboards integrated with REST APIs. Skilled in Python, JavaScript, TypeScript, and Node.js.",
  stats: [
    { value: "2", label: "Engineering Roles" },
    { value: "5", label: "Featured Projects" },
    { value: "8.53", label: "B.Sc. CS CGPA" },
    { value: "4", label: "Certifications" },
  ],
};

export const roles = [
  "Software Engineer",
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
];

export const data = {
  summary: profile.summary,

  workProcessIntro: {
    heading: "From problem to product.",
    text: "A structured, iterative engineering approach to building thoughtful digital solutions.",
  },

  workProcess: [
    {
      number: "01",
      phase: "PHASE 01",
      title: "Understand",
      text: "Analyze the problem, user requirements, and desired outcomes before determining interface structure or component architecture.",
    },
    {
      number: "02",
      phase: "PHASE 02",
      title: "Design",
      text: "Establish visual hierarchy, responsive layout patterns, intuitive navigation, and micro-interactions for a friction-free experience.",
    },
    {
      number: "03",
      phase: "PHASE 03",
      title: "Build",
      text: "Translate designs into modular, reusable React components with clean state management, accessible markup, and efficient logic.",
    },
    {
      number: "04",
      phase: "PHASE 04",
      title: "Test & Improve",
      text: "Verify cross-browser responsiveness, keyboard accessibility, edge cases, and performance before deploying to production.",
    },
  ],

  skills: [
    {
      category: "Frontend & UI",
      icon: "layout",
      items: [
        "React.js",
        "React Hooks",
        "Tailwind CSS",
        "DaisyUI",
        "Zustand",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5 & CSS3",
        "Angular",
        "Recharts",
      ],
    },
    {
      category: "Backend & Realtime",
      icon: "server",
      items: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Axios",
        "Socket.IO (WebSockets)",
        "Role-Based Access Control",
        "CRUD Workflows",
      ],
    },
    {
      category: "Databases & ORM",
      icon: "database",
      items: [
        "MongoDB Atlas",
        "PostgreSQL",
        "MySQL",
        "SQLite",
        "Firebase",
        "Prisma ORM",
        "Mongoose",
        "Data Modelling",
      ],
    },
    {
      category: "Auth & Developer Tools",
      icon: "shield",
      items: [
        "JWT & Bcrypt",
        "Google OAuth 2.0",
        "Cloudinary",
        "Git & GitHub",
        "Postman",
        "Vercel",
        "Jira",
        "Selenium",
      ],
    },
    {
      category: "Maps & GIS",
      icon: "map",
      items: ["MapLibre GL JS", "Three.js", "GeoServer", "GIS"],
    },
    {
      category: "Languages & Other Tools",
      icon: "terminal",
      items: [
        "Python",
        "JavaScript",
        "TypeScript",
        "C/C++",
        "VS Code",
        "Figma",
        "Canva",
        "Power BI",
        "Excel",
      ],
    },
  ],

  projects: [
    {
      id: "canopy",
      index: "01",
      title: "Canopy – 3D Tree Map Visualization",
      shortTitle: "Canopy 3D",
      company: "Ornet Technology",
      category: "Geospatial & 3D",
      featured: true,
      visual: "canopy",
      tech: ["React.js", "JavaScript", "MapLibre GL JS", "Three.js", "GeoServer", "GIS"],
      description:
        "Developed 3D tree visualization features for a geospatial tree census application. Created and integrated 3D tree icons/models into the map interface using Three.js and MapLibre GL JS, and configured geospatial layers in GeoServer to display tree-related data on interactive maps.",
      points: [
        "Created and integrated 3D tree icons and models for interactive map visualization.",
        "Worked with Three.js and MapLibre GL JS to display 3D tree elements on the map.",
        "Added and configured geospatial layers in GeoServer for tree census visualization.",
        "Integrated geospatial data layers with the React-based frontend.",
      ],
    },
    {
      id: "account-dashboard",
      index: "02",
      title: "Account Dashboard – Sales Performance & Liability Modules",
      shortTitle: "Account Dashboard",
      company: "Ornet Technology",
      category: "Frontend",
      featured: true,
      visual: "dashboard",
      tech: ["React.js", "JavaScript", "REST APIs", "Axios", "JSON", "HTML5", "CSS3"],
      description:
        "Contributed to an Account Dashboard by developing two key modules: Sales Performance and Liability. Built frontend components using React.js and integrated REST APIs using Axios to fetch and display account-related information as structured business data.",
      points: [
        "Developed frontend functionality for the Sales Performance and Liability modules using React.js.",
        "Integrated REST APIs using Axios to retrieve and display dynamic account-related data.",
        "Handled API requests, responses, and JSON data within React components.",
        "Implemented dynamic data rendering for sales performance and liability information.",
        "Integrated backend services with the frontend dashboard.",
      ],
    },
    {
      id: "crm",
      index: "03",
      title: "CRM (Customer Relationship Management)",
      shortTitle: "CRM System",
      category: "Full-Stack",
      featured: false,
      visual: "crm",
      tech: ["React.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
      description:
        "A full-stack CRM system built with secure lead management, complete CRUD operations, responsive analytics dashboards, and validated REST APIs powered by Express.js and PostgreSQL.",
      points: [
        "Developed a full-stack CRM system with secure lead management and complete CRUD operations.",
        "Built responsive dashboards with search, filtering, and analytics using React.js and Tailwind CSS.",
        "Designed REST APIs using Express.js and PostgreSQL with validation and authentication.",
      ],
    },
    {
      id: "webdrive",
      index: "04",
      title: "WebDrive",
      shortTitle: "WebDrive",
      category: "Full-Stack",
      featured: false,
      visual: "webdrive",
      tech: ["React.js", "Firebase", "Tailwind CSS"],
      description:
        "A cloud-based file management application powered by React.js and Firebase, featuring Firebase Authentication, Cloud Storage, and a responsive Tailwind CSS dashboard.",
      points: [
        "Built a cloud-based file management application using React.js and Firebase.",
        "Implemented Firebase Authentication, Cloud Storage, and a responsive dashboard using Tailwind CSS.",
      ],
    },
    {
      id: "news-system",
      index: "05",
      title: "Daily News Management System",
      shortTitle: "News CMS",
      category: "Full-Stack",
      featured: false,
      visual: "news",
      tech: ["PHP", "MySQL", "Bootstrap", "jQuery", "AJAX"],
      description:
        "A responsive news management dashboard featuring complete CRUD workflows, live AJAX updates, search, filtering, pagination, LocalStorage, and validated file uploads.",
      points: [
        "Built a responsive news management dashboard with complete CRUD operations.",
        "Implemented AJAX-based updates, search, filtering, pagination, and LocalStorage.",
        "Developed secure file upload with validation using PHP, MySQL, Bootstrap, and jQuery.",
      ],
    },
  ],

  experience: [
    {
      role: "Software Engineer",
      company: "Ornet Technology",
      location: "Ghansoli, Navi Mumbai",
      duration: "27 July 2026 – Present",
      current: true,
      points: [
        "Developed 3D tree visualization features for the Canopy geospatial tree census application using React.js, MapLibre GL JS, and Three.js.",
        "Configured and added geospatial layers in GeoServer and integrated them with the React frontend.",
        "Built the Sales Performance and Liability modules of an Account Dashboard using React.js.",
        "Integrated REST APIs using Axios and handled JSON responses for dynamic data rendering.",
        "Used Git, GitHub, Postman, and Jira for version control, API testing, and task tracking.",
        "Collaborated with cross-functional teams in an Agile environment.",
      ],
    },
    {
      role: "Trainee Engineer",
      company: "Cognexia AI LLP",
      location: "Ghansoli, Navi Mumbai",
      duration: "Feb 2026 – May 2026",
      current: false,
      points: [
        "Worked as a Trainee Engineer, gaining hands-on experience in frontend and backend development.",
        "Developed and maintained responsive web applications using React.js, Angular, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, and DaisyUI.",
        "Built and integrated backend services using Node.js, Express.js, and REST APIs.",
        "Worked with MongoDB, SQL, PostgreSQL, and SQLite for data storage and management.",
        "Contributed to API integration, debugging, software testing, responsive web design, and performance optimization.",
        "Used Git, GitHub, Postman, VS Code, and Figma for version control, API testing, and collaboration.",
        "Collaborated with cross-functional teams following Agile practices.",
      ],
    },
  ],

  education: [
    {
      degree: "B.Sc. Computer Science",
      institution: "SIES College, Navi Mumbai",
      period: "2022 – 2025",
      score: "CGPA: 8.53",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Sainath College, Vashi",
      period: "2020 – 2022",
      score: "62.50%",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Sainath School, Vashi",
      period: "2019 – 2020",
      score: "82.20%",
    },
  ],

  certifications: [
    { title: "Cybersecurity Fundamentals", issuer: "Great Learning & Harvard" },
    { title: "PostgreSQL Course", issuer: "Great Learning" },
    { title: "MERN Stack Development", issuer: "Great Learning" },
    { title: "Full Stack Development", issuer: "Simplilearn Skillup" },
  ],

  achievements: [
    {
      title: "10th Position in 5 KM Marathon",
      detail: "Competitive distance running & endurance",
    },
    {
      title: "Open-source contributor on GitHub",
      detail: "Contributing code and collaborating with developers",
    },
  ],

  personal: {
    languages: ["Hindi", "English", "Marathi"],
    hobbies: ["Early morning running", "Physical activities"],
    interests: ["Problem solving", "Learning new technologies", "Defence topics"],
  },
};
