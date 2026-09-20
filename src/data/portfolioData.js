export const portfolioData = {
  personal: {
    name: "Abdul Wahab",
    role: "Backend Developer | Node.js",
    subRole: "Backend Developer & Software Engineer",
    tagline: "Backend developer with hands-on experience building RESTful APIs using Node.js and Express.js, implementing secure JWT authentication, and designing MongoDB databases.",
    email: "abdul.wahab1488@gmail.com",
    phone: "+92 3068131940",
    phoneDisplay: "+92 306 8131940",
    whatsappLink: "https://wa.me/923068131940?text=Hi%20Abdul%20Wahab,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect!",
    github: "https://github.com/AbdulWahab1488",
    resumeUrl: "/Abdul_Wahab_Resume.pdf",
    location: "Islamabad, Pakistan",
    availability: "Available for Roles & Internships",
    languages: [
      { name: "English", level: "Full Professional Proficiency" },
      { name: "Urdu", level: "Native Proficiency" },
    ],
    bio: [
      "Backend developer with hands-on experience building RESTful APIs using Node.js and Express.js. Skilled in implementing secure JWT authentication with bcrypt password hashing and designing MongoDB databases with Mongoose for user and workout data.",
      "Experienced in integrating Google Gemini AI with LangChain to deliver AI-powered fitness and nutrition assistance through a backend chat API. Focused on building secure, maintainable APIs, with basic frontend knowledge (HTML, CSS, React.js) to support cross-team collaboration. Eager to grow in a collaborative engineering team while deepening my backend and API design expertise.",
    ],
    stats: [
      { label: "Education", value: "BS Software Eng." },
      { label: "University", value: "IIUI (2022-2026)" },
      { label: "Primary Stack", value: "Node.js & Express" },
      { label: "Focus", value: "Backend & APIs" },
    ],
  },

  skills: [
    {
      category: "Backend Development",
      items: ["Node.js", "Express.js", "RESTful API Design", "Client-Server Communication", "JSON Data Handling"],
    },
    {
      category: "Authentication & Security",
      items: ["JWT Authentication", "bcrypt Password Hashing"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "Mongoose", "CRUD Operations", "Data Modeling"],
    },
    {
      category: "Programming Languages",
      items: ["JavaScript"],
    },
    {
      category: "Frontend (Basic)",
      items: ["HTML", "CSS", "React.js"],
    },
    {
      category: "Tools",
      items: ["VS Code", "Git", "GitHub", "Postman", "MongoDB Atlas", "Vercel"],
    },
  ],

  experience: [
    {
      title: "Backend Developer",
      company: "Solutions Player",
      period: "Mar 2026 – Present",
      location: "Islamabad, Pakistan",
      highlights: [
        "Developed RESTful APIs using Node.js and Express.js to manage user accounts and workout data.",
        "Implemented JWT-based authentication with bcrypt password hashing to secure user accounts and protect sensitive data.",
        "Designed and integrated MongoDB databases using Mongoose to manage user profiles and workout records, supporting full CRUD operations and data relationships.",
        "Integrated Google Gemini AI with LangChain to build a backend chat API that delivers AI-powered fitness and nutrition assistance.",
        "Built protected API routes using JWT middleware so users can only access and manage their own profiles and workout records.",
        "Structured the backend into routes, controllers, and models to keep the codebase modular and easier to maintain.",
      ],
    },
  ],

  education: [
    {
      degree: "BS in Software Engineering",
      institution: "International Islamic University - Islamabad, Pakistan",
      period: "Sep, 2022 – June, 2026",
      location: "Islamabad, Pakistan",
      description:
        "Pursuing Bachelor of Science in Software Engineering, building strong foundations in software architecture, database management, and web development.",
      highlights: [
        "Core Coursework: Web Engineering, Database Systems, Object-Oriented Programming (OOP)",
        "Focus: Backend Architecture, RESTful API design, and Database Management",
      ],
    },
  ],
};
