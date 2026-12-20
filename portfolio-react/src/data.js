export const roles = [
  "Software Engineer",
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
];

export const data = {
  summary:
    "Software Engineer with strong fundamentals in full-stack web development, data structures, and algorithms. Currently working at Ornet Technology, building React.js applications including geospatial 3D map visualizations and business dashboards integrated with REST APIs. Skilled in Python, JavaScript, TypeScript, and Node.js.",

  
  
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
      items: [
        "React.js", "React Hooks", "Tailwind CSS", "DaisyUI", "Zustand",
        "TypeScript", "JavaScript (ES6+)", "HTML5 & CSS3", "Angular", "Recharts",
      ],
     },
    
     
    {
      category: "Backend & Realtime",
      items: [
        "Node.js", "Express.js", "RESTful APIs", "Axios",
        "Socket.IO (WebSockets)", "Role-Based Access Control", "CRUD Workflows",
      ],
    },
    {
      category: "Databases & ORM",
      items: [
        "MongoDB Atlas", "PostgreSQL", "MySQL", "SQLite", "Firebase",
        "Prisma ORM", "Mongoose", "Data Modelling",
      ],
    },
    {
      category: "Auth & Developer Tools",
      items: [
        "JWT & Bcrypt", "Google OAuth 2.0", "Cloudinary",
        "Git & GitHub", "Postman", "Vercel", "Jira", "Selenium",
      ],
    },
    {
      category: "Maps & GIS",
      items: ["MapLibre GL JS", "Three.js", "GeoServer", "GIS"],
    },
    {
      category: "Languages & Other Tools",
      items: [
        "Python", "JavaScript", "TypeScript", "C/C++",
        "VS Code", "Figma", "Canva", "Power BI", "Excel",
      ],
    },
  ],

  projects: [
    {
      title: "Canopy – 3D Tree Map Visualization",
      company: "Ornet Technology",
      tech: "React.js, JavaScript, MapLibre GL JS, Three.js, GeoServer, GIS",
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
      title: "Account Dashboard – Sales Performance & Liability Modules",
      company: "Ornet Technology",
      tech: "React.js, JavaScript, REST APIs, Axios, JSON, HTML5, CSS3",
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
      title: "Daily News Management System",
      tech: "PHP, MySQL, Bootstrap, jQuery, AJAX",
      points: [
        "Built a responsive news management dashboard with complete CRUD operations.",
        "Implemented AJAX-based updates, search, filtering, pagination, and LocalStorage.",
        "Developed secure file upload with validation using PHP, MySQL, Bootstrap, and jQuery.",
      ],
    },
    {
      title: "WebDrive",
      tech: "React.js, Firebase, Tailwind CSS",
      points: [
        "Built a cloud-based file management application using React.js and Firebase.",
        "Implemented Firebase Authentication, Cloud Storage, and a responsive dashboard using Tailwind CSS.",
      ],
    },
    {
      title: "CRM (Customer Relationship Management)",
      tech: "React.js, Express.js, PostgreSQL, Tailwind CSS",
      points: [
        "Developed a full-stack CRM system with secure lead management and complete CRUD operations.",
        "Built responsive dashboards with search, filtering, and analytics using React.js and Tailwind CSS.",
        "Designed REST APIs using Express.js and PostgreSQL with validation and authentication.",
      ],
    },
  ],

  experience: [
    {
      title: "Software Engineer | Ornet Technology",
      location: "Ghansoli, Navi Mumbai",
      duration: " 27 July 2026 – Present", // change to your real joining month/year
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
      title: "Trainee Engineer | Cognexia AI LLP",
      location: "Ghansoli, Navi Mumbai",
      duration: "Feb 2026 to May 2026", // add the dates, for example "2025 – 2026"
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
    "B.Sc. Computer Science (2022–2025) – SIES College, Navi Mumbai (CGPA: 8.53)",
    "HSC (2020–2022) – Sainath College, Vashi (62.50%)",
    "SSC (2019–2020) – Sainath School, Vashi (82.20%)",
  ],

  certifications: [
    "Cybersecurity Fundamentals – Great Learning & Harvard",
    "PostgreSQL Course – Great Learning",
    "MERN Stack Development – Great Learning",
    "Full Stack Development – Simplilearn Skillup",
  ],

  achievements: ["10th position in 5 KM Marathon", "Open-source contributor on GitHub"],
};