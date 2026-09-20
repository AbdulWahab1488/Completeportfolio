export const portfolioData = {
  personal: {
    name: "Abdul Wahab",
    firstName: "Abdul",
    lastName: "Wahab",
    role: "Web Developer",
    subRole: "Backend Developer & Software Engineering Student",
    tagline: "Software Engineering student at International Islamic University Islamabad, with a focus on Backend Development using Node.js, Express.js, REST APIs, and MongoDB.",
    email: "abdul.wahab1488@gmail.com",
    phone: "+92 3068131940",
    phoneDisplay: "+92 306 8131940",
    whatsappLink: "https://wa.me/923068131940?text=Hi%20Abdul%20Wahab,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect!",
    github: "https://github.com/AbdulWahab1488",
    resumeUrl: "/Abdul_Wahab_Resume.pdf",
    location: "Islamabad, Pakistan",
    availability: "Seeking Web Development Internship",
    languages: [
      { name: "English", level: "Fluent" },
      { name: "Urdu", level: "Fluent" },
    ],
    bio: [
      "Motivated Web Development student with a focus on Backend Development using Node.js.",
      "Familiar with JavaScript, Node.js, Express.js, REST APIs, and basic databases. Seeking a Web Development Internship to gain hands-on experience and grow as a Backend Developer.",
    ],
    stats: [
      { label: "Education", value: "BS Software Eng." },
      { label: "University", value: "IIUI (2022-2026)" },
      { label: "Primary Stack", value: "Node.js & Express" },
      { label: "Status", value: "Available for Internship" },
    ],
  },

  skills: [
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      category: "Programming",
      items: ["JavaScript", "Basic OOP", "Async Programming"],
    },
    {
      category: "Database",
      items: ["MongoDB", "CRUD Operations"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
      category: "Frontend",
      items: ["HTML5", "CSS3", "JavaScript"],
    },
  ],

  experience: [
    {
      id: "exp-formoptix",
      title: "Backend Development",
      company: "Personal Projects — Formoptix",
      period: "2025 - 2026",
      location: "Islamabad, Pakistan",
      subtitle: "Personal Projects — Formoptix | 2025 - 2026",
      highlights: [
        "Developed backend services using Node.js and Express.js, implementing RESTful APIs for user and workout management.",
        "Implemented JWT-based authentication with secure password hashing using bcrypt for user account protection.",
        "Integrated MongoDB with Mongoose to manage user profiles, workout records, CRUD operations, and data relationships.",
        "Integrated Google Gemini AI using LangChain to provide AI-powered fitness and nutrition assistance through a backend chat API.",
      ],
    },
    {
      id: "exp-solutions",
      title: "Web Development Training",
      company: "Solutions Player",
      period: "Jun 2026 - Present",
      location: "Islamabad, Pakistan",
      subtitle: "Solutions Player, Islamabad | Jun 2026 - Present",
      highlights: [
        "Learned the fundamentals of HTML, CSS, and JavaScript.",
        "Developed a basic understanding of React.js, Node.js, and Express.js.",
        "Studied REST APIs, MongoDB, and CRUD operations.",
        "Practiced basic frontend and backend development concepts.",
      ],
    },
  ],

  education: [
    {
      id: "edu-iiui",
      degree: "Bachelors In Software Engineering",
      institution: "International Islamic University, Islamabad",
      period: "2022 - 2026",
      location: "Islamabad, Pakistan",
      subtitle: "International Islamic University, Islamabad | 2022 - 2026",
      description:
        "Pursuing Bachelor of Science in Software Engineering, building strong foundations in software architecture, database management, and web development.",
      highlights: [
        "Core Coursework: Web Engineering, Database Systems, Object-Oriented Programming (OOP)",
        "Focus: Backend Architecture, RESTful API design, and Database Management",
      ],
    },
  ],

  projects: [
    {
      id: "formoptix",
      title: "Formoptix — Backend API Architecture",
      tech: "Node.js, Express.js, MongoDB, JWT, LangChain",
      category: "Backend Architecture",
      description:
        "Scalable backend system providing RESTful APIs for user authentication, workout tracking, and fitness assistance.",
      fullDescription:
        "Formoptix is an engineered backend architecture built with Node.js and Express.js. It features end-to-end RESTful APIs for workout management, secure token authentication with bcrypt and JWT, structured MongoDB schemas with Mongoose, and a backend chat endpoint leveraging Google Gemini with LangChain.",
      features: [
        "Architected modular routing and controller layers in Node.js and Express.js",
        "Implemented secure JWT-based authorization and salted bcrypt password encryption",
        "Designed MongoDB schemas and Mongoose models for workout logs and user profiles",
        "Integrated Gemini chat API via LangChain for contextual fitness recommendations",
        "Documented and tested RESTful endpoints using Postman for reliable performance",
      ],
      mockEndpoints: [
        { method: "POST", path: "/api/auth/register", desc: "User registration & password hashing" },
        { method: "POST", path: "/api/auth/login", desc: "JWT authentication & session token" },
        { method: "GET", path: "/api/workouts", desc: "Fetch user-specific workout routines" },
        { method: "POST", path: "/api/workouts", desc: "Create new workout session entry" },
        { method: "POST", path: "/api/chat", desc: "LangChain & Gemini assisted queries" },
      ],
      tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "REST APIs"],
    },
    {
      id: "solutions-training",
      title: "Full-Stack Web Foundations & CRUD Systems",
      tech: "HTML5, CSS3, JavaScript, React.js, Node.js",
      category: "Full Stack Training",
      description:
        "Hands-on web development training modules covering front-end interfaces, REST APIs, and database CRUD operations.",
      fullDescription:
        "Practical projects and modules completed during web development training at Solutions Player, focusing on semantic HTML, responsive CSS, core JavaScript mechanisms, foundational React UI components, and Node.js/Express server logic.",
      features: [
        "Built responsive, mobile-first web interfaces with clean HTML5 and CSS3",
        "Developed interactive UI elements and asynchronous state workflows in JavaScript",
        "Constructed basic REST APIs and route handlers with Express.js",
        "Integrated MongoDB database collections with complete CRUD lifecycle operations",
        "Employed Git & GitHub for clean version control and team-aligned workflows",
      ],
      mockEndpoints: [
        { method: "GET", path: "/api/items", desc: "List records with status filters" },
        { method: "POST", path: "/api/items", desc: "Create item record with validation" },
        { method: "PUT", path: "/api/items/:id", desc: "Update item properties" },
        { method: "DELETE", path: "/api/items/:id", desc: "Safely remove item record" },
      ],
      tags: ["JavaScript", "HTML5", "CSS3", "React.js", "Node.js", "MongoDB"],
    },
  ],
};
