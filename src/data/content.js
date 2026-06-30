// =============================================================
//  EDIT YOUR PORTFOLIO CONTENT HERE
//  This is the ONLY file you need to change to make the site yours.
//  Replace the placeholder text, links, and projects below.
// =============================================================

export const profile = {
  name: "Nada Rababah",
  // Shown in the hero, rotates through these roles
  roles: ["Full-Stack Developer", "React Developer", "Node.js Developer"],
  tagline:
    "I turn ideas into modern, scalable, and user-friendly web applications with clean, efficient code.",
  location: "Amman, Jordan",
  avatarInitials: "NR", // fallback if you don't add an avatar image
  resumeUrl: "/resume.pdf", // generated PDF resume — run `npm run resume` to (re)build it
};

export const about = {
  heading: "About Me",
  paragraphs: [
    "I am a Full-Stack Developer with a strong passion for building modern, scalable, and user-friendly web applications. I specialize in turning ideas into fully functional digital products using clean and efficient code.",
    "I have over 1 year of experience in web development and have successfully worked on more than 10 projects, ranging from dynamic websites to full-stack web applications. I enjoy solving problems, learning new technologies, and continuously improving my skills to deliver high-quality results.",
    "My goal is to build reliable and efficient software solutions that provide real value to users and businesses.",
  ],
  highlights: [
    { value: "1+", label: "Years Experience" },
    { value: "10+", label: "Projects Completed" },
    { value: "Full-Stack", label: "Frontend & Backend" },
  ],
};

// Group skills however you like. Add/remove groups and items freely.
export const skills = [
  {
    category: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST API Development"],
  },
  {
    category: "Database",
    items: ["MySQL"],
  },
  {
    category: "Tools & Others",
    items: ["Git", "GitHub"],
  },
];

// Add as many projects as you want. `link` and `repo` are optional.
export const projects = [
  {
    title: "MSS Team",
    description:
      "A modern landing page built with React to showcase the company's work and services, with a clean, responsive interface.",
    tags: ["React", "JavaScript", "Responsive Design"],
    link: "https://www.mssteam.co/",
    repo: "",
    accent: "#6366f1",
  },
  {
    title: "Fanodermal",
    description:
      "A clinic appointment booking system built with Laravel, allowing patients to schedule and manage appointments online.",
    tags: ["Laravel", "PHP", "MySQL"],
    link: "https://www.fanodermal.com/",
    repo: "",
    accent: "#ec4899",
  },
  {
    title: "MAFA Courses",
    description:
      "An online learning platform specialized in providing and managing online courses for students.",
    tags: ["Web Development", "REST API", "Responsive Design"],
    link: "https://www.mafa.education/",
    repo: "",
    accent: "#14b8a6",
  },
];

export const contact = {
  heading: "Let's work together",
  blurb:
    "Have a project in mind or just want to say hi? My inbox is always open.",
  email: "nadarab4@gmail.com",
};

// Set any link to "" to hide it.
export const socials = {
  github: "https://github.com/nadarab",
  linkedin: "https://www.linkedin.com/in/nada-rababah-842a90236",
  twitter: "",
  email: "nadarab4@gmail.com",
};

// Navigation links — these map to section ids in the page.
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
