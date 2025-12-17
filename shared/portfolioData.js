const PHONE = process.env.NEXT_PUBLIC_PHONE || "+91-00000-00000";
const EMAIL = process.env.NEXT_PUBLIC_EMAIL || "your.email@example.com";

const about = `I am Vikas Bhagat, a Computer Engineering student at DBIT. I am passionate about Generative AI and MERN Stack Development, with a strong interest in pursuing Agentic AI. I have built a meditation website and several full-stack applications, and through the Generative AI Mastermind Program by Outskill, I gained hands-on experience in AI model training and prompt engineering. My goal is to master Agentic AI and leverage these combined skills to create innovative, autonomous, and impactful real-world applications.`;

const projects = [
  {
    title: "AI Chatbot",
    desc: "Conversational portfolio assistant powered by Groq/HF with memory and quick replies.",
    tags: ["Next.js", "Express", "LLM", "MongoDB"],
    highlights: ["Quick replies and typing indicator", "Dark/light theme with modern UI"],
  },
  {
    title: "Pet Adoption Mobile App",
    timeline: "Jan 2025 - Apr 2025",
    org: "Don Bosco Institute of Technology (D.B.I.T)",
    desc: "Android app for exploring, filtering, and adopting pets with real-time data and secure auth.",
    tags: ["Flutter", "Firebase Auth", "Firestore", "Android"],
    highlights: [
      "Flutter-based UI with clean navigation",
      "Firebase Authentication & Firestore integration",
      "Adopt a Pet with filters (type, age, breed)",
      "Sections for pet care products and training",
      "Optimized for a wide range of Android devices",
    ],
  },
  {
    title: "Spiritual Aura - Meditation & Wellness Website",
    timeline: "Jul 2024 - Nov 2024",
    org: "Don Bosco Institute of Technology (D.B.I.T)",
    desc: "Meditation and wellness site with timer, relaxing music, pranayama, blogs, and Firebase auth.",
    tags: ["HTML", "CSS", "JavaScript", "Firebase"],
    highlights: [
      "Clean, modern frontend with smooth transitions",
      "Firebase Authentication for login/signup",
      "Real-time meditation thoughts and timer",
      "Relaxing music, pranayama, and blogs",
      "Fully responsive layout",
    ],
  },
];

const skills = {
  "Industry Knowledge": ["Full-Stack Development", "Prompt Engineering", "Generative AI Tools"],
  "Tools & Technologies": [
    "Python", "PostgreSQL", "MySQL", "Cloud Firestore", "Firebase", "XAMPP", "ChatGPT", "CSS", "HTML", "C"
  ],
  "Other Skills": []
};

const education = [
  {
    institution: "Don Bosco Institute of Technology (D.B.I.T)-Kurla",
    degree: "3rd year, Computer Engineering",
    timeline: "Aug 2023 - May 2027",
    grade: undefined,
    skills: ["C"],
  },
  {
    institution: "SMT. CHM College, Ulhasnagar - 03",
    degree: "HSC",
    timeline: "Oct 2021 - Mar 2023",
    grade: "86.67",
    skills: ["HTML", "CSS"],
  },
  {
    institution: "Fatima High School (Badlapur)",
    degree: "SSC",
    timeline: "Jun 2009 - Mar 2021",
    grade: "95.40",
    skills: [],
  },
];

const contact = { phone: PHONE, email: EMAIL };

module.exports = { about, projects, education, skills, contact };
