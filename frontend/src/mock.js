// Mock data for portfolio

export const personalInfo = {
  name: "Adarsh Sanjivan Waghmare",
  title: "Backend Developer",
  tagline: "Building scalable APIs and backend systems",
  location: "Hinjewadi, Pune",
  email: "waghmareadarsh0122@gmail.com",
  phone: "9136211332",
  linkedin: "https://linkedin.com/in/adarsh-waghmare",
  github: "https://github.com/your-username",
  resumeUrl: "https://customer-assets.emergentagent.com/job_9200eea0-95e7-4b8b-a8e0-3bc1c003205e/artifacts/maaklj4o_Adarsh-Sanjivan-Waghmare.pdf"
};

export const about = {
  summary: "Passionate Backend Developer with 2+ years of experience in building scalable web applications and RESTful APIs. Specialized in PHP, Laravel, and modern JavaScript frameworks. Strong focus on clean code, database optimization, and delivering high-quality solutions. Currently working at Digitalize The Globe, where I develop and maintain dynamic websites using cutting-edge technologies.",
  strengths: ["Versatility", "Honesty", "Creativity", "Hardworking"]
};

export const skills = {
  backend: [
    { name: "PHP", level: 90 },
    { name: "Laravel", level: 85 },
    { name: "Node.js", level: 65 },
    { name: "REST API Development", level: 85 }
  ],
  frontend: [
    { name: "React", level: 80 },
    { name: "JavaScript", level: 85 },
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 85 },
    { name: "Tailwind CSS", level: 85 },
    { name: "Bootstrap", level: 80 }
  ],
  database: [
    { name: "MySQL", level: 85 },
    { name: "MongoDB", level: 75 }
  ],
  tools: [
    { name: "Git", level: 85 },
    { name: "Postman", level: 80 },
    { name: "VPS Server Management", level: 75 },
    { name: "Vercel", level: 70 }
  ]
};

export const projects = [
  {
    id: 1,
    title: "Human Resource Management System (HRM)",
    description: "Developed a complete HRM system for managing employee data and HR operations. Implemented attendance tracking, salary report generation with yearly filters, and role-based access for admins and employees. Integrated email notifications for attendance submissions.",
    techStack: ["Laravel", "MySQL", "JavaScript", "Tailwind CSS"],
    liveUrl: null,
    githubUrl: null
  },
  {
    id: 2,
    title: "Insurance Platform Website",
    description: "Developed and maintained an insurance service website with dynamic pages and lead inquiry forms. Implemented backend functionality and server integration for seamless user experience.",
    techStack: ["Next.js", "MongoDB", "Tailwind CSS", "Node.js"],
    liveUrl: "https://buyvima.com/",
    githubUrl: null
  },
  {
    id: 3,
    title: "Travel Booking Website",
    description: "Built a responsive tourism website showcasing travel packages. Implemented dynamic tour listings and inquiry management system for customer engagement.",
    techStack: ["Next.js", "MongoDB", "Tailwind CSS", "Node.js"],
    liveUrl: "https://landscapeholiday.com/",
    githubUrl: null
  },
  {
    id: 4,
    title: "Real Estate Website",
    description: "Developed a real estate website for property listings. Implemented property display pages and inquiry forms with smooth user interface.",
    techStack: ["Next.js", "MongoDB", "Tailwind CSS", "Node.js"],
    liveUrl: "https://risingspaces.in/",
    githubUrl: null
  },
  {
    id: 5,
    title: "Bike Rental Demand Prediction",
    description: "Built a machine learning model to predict bike rental demand. Performed data cleaning, exploratory data analysis, and feature engineering. Visualized insights to understand demand trends.",
    techStack: ["Python", "Pandas", "NumPy", "Machine Learning"],
    liveUrl: null,
    githubUrl: null
  }
];

export const experience = [
  {
    id: 1,
    role: "Web Developer",
    company: "Digitalize The Globe",
    duration: "April 2024 - Present",
    location: "Pune, India",
    responsibilities: [
      "Developed and maintained dynamic websites using PHP, Laravel, JavaScript and MySQL",
      "Built responsive user interfaces using HTML, CSS, Bootstrap and Tailwind CSS",
      "Worked on backend functionality and database integration",
      "Assisted with basic backend API tasks using Node.js",
      "Improved website performance and optimized database queries"
    ]
  },
  {
    id: 2,
    role: "Web Developer (Intern)",
    company: "A.K. Infosol Pvt. Ltd.",
    duration: "June 2022 - December 2023",
    location: "Pune, India",
    responsibilities: [
      "Assisted in developing web applications using PHP, MySQL, HTML, CSS and JavaScript",
      "Implemented responsive layouts and UI improvements",
      "Worked on CRUD operations and database management",
      "Supported website testing and debugging activities"
    ]
  }
];

export const education = [
  {
    degree: "MCA (Master of Computer Applications)",
    institution: "Savitribai Phule Pune University",
    duration: "2021 - 2023",
    percentage: "74.40%"
  },
  {
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "Dr. CV Raman University",
    duration: "2018 - 2021",
    percentage: "75.60%"
  }
];
