/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Yashwanth H B",
  title: "Hi, I'm Yashwanth",
  subTitle: emoji(
    "ECE Undergraduate (2027) 💻 interested in Web Development, Cybersecurity, and building real-world projects. Currently learning MERN Stack & Python, with a growing interest in Blue Teaming and defensive security. Always eager to learn, build, and explore new technologies."
  ),
  resumeLink:
    "", // TODO: Add your resume Google Drive link here
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/yashuhb18", // Updated username
  linkedin: "https://www.linkedin.com/in/yashwanth-h-b/", // TODO: Replace with your actual LinkedIn URL
  gmail: "yashuhb18@gmail.com",
  // gitlab: "",
  // facebook: "",
  // medium: "",
  // stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle:
    "Building modern web applications, exploring blue team operations, and using modern AI tools for brainstorming, debugging, and building smarter solutions.",
  skills: [
    emoji(
      "⚡ Learning to build modern and scalable web applications using MERN Stack & Python"
    ),
    emoji(
      "⚡ Explore Blue Team operations, SIEM monitoring, and threat analysis using Splunk"
    ),
    emoji(
      "⚡ Analyze network traffic and investigate security events with Wireshark & Nmap"
    ),
    emoji(
      "⚡ Use modern AI tools for brainstorming, debugging, and building smarter solutions"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "windows",
      fontAwesomeClassname: "fab fa-windows"
    },
    {
      skillName: "networking",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "shield / security",
      fontAwesomeClassname: "fas fa-shield-alt"
    },
    {
      skillName: "terminal",
      fontAwesomeClassname: "fas fa-terminal"
    },
    {
      skillName: "mongodb",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "supabase",
      fontAwesomeClassname: "fas fa-bolt"
    },
    {
      skillName: "vercel",
      fontAwesomeClassname: "fas fa-cloud-upload-alt"
    },
    {
      skillName: "railway",
      fontAwesomeClassname: "fas fa-train"
    },
    {
      skillName: "node js",
      fontAwesomeClassname: "fab fa-node-js"
    },
    {
      skillName: "react",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "antigravity",
      fontAwesomeClassname: "fas fa-rocket"
    },
    {
      skillName: "vs code",
      fontAwesomeClassname: "fas fa-laptop-code"
    },
    {
      skillName: "wireshark",
      fontAwesomeClassname: "fas fa-fish"
    },
    {
      skillName: "nmap",
      fontAwesomeClassname: "fas fa-user-secret"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Maharaja Institute of Technology, Mysuru",
      logo: require("./assets/images/mitLogo.png"),
      subHeader:
        "Bachelor of Engineering (B.E.) – Electronics & Communication Engineering",
      duration: "2023 - Expected 2027",
      desc: "Focused on Embedded Systems and Microcontrollers including 8051 & Cortex-M3, while actively exploring Cybersecurity, Networking, and modern IT technologies.",
      descBullets: [
        "Active member of the Yanthronics Club, participating in technical workshops, ideathons, hackathons, and innovation-driven events."
      ]
    },
    {
      schoolName: "BGS Pre-University College",
      logo: require("./assets/images/bgsLogo.png"),
      subHeader: "Pre-University Course (PCMB – Science Stream)",
      duration: "2021 - 2023",
      desc: "Graduated with 85% in the PCMB stream, developing strong analytical, problem-solving, and technical fundamentals that sparked my interest in engineering and technology.",
      descBullets: []
    },
    {
      schoolName: "Vagbharathi Vidhya Samsthe",
      logo: require("./assets/images/schoolLogo.jpg"),
      subHeader: "Secondary School Leaving Certificate (SSLC)",
      duration: "2011 - 2021",
      desc: "Graduated with 87% in SSLC while actively participating in cultural activities, sports events, and extracurricular programs throughout school life.",
      descBullets: [
        "Represented at the state level in the 100-meter running event, showcasing discipline, consistency, and competitive spirit alongside academics."
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "MERN Stack Development (Learning)",
      progressPercentage: "70%"
    },
    {
      Stack: "Cybersecurity & Blue Teaming (Learning)",
      progressPercentage: "65%"
    },
    {
      Stack: "Networking & Traffic Analysis (Learning)",
      progressPercentage: "85%"
    },
    {
      Stack: "Python Programming (Learning)",
      progressPercentage: "55%"
    },
    {
      Stack: "Frontend Design & UI/UX (Learning)",
      progressPercentage: "50%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Virtual Intern",
      company: "iStudio Technologies",
      companylogo: require("./assets/images/istudioLogo.webp"),
      date: "2025 – Present (3 Months)",
      desc: "Currently undergoing a 3-month virtual internship focused on industry-level training and hands-on projects.",
      descBullets: []
    },
    {
      role: "Cybersecurity Virtual Intern",
      company: "Deloitte",
      companylogo: require("./assets/images/deloitteLogo.webp"),
      date: "2025",
      desc: "Analyzed simulated enterprise security scenarios and incident cases.",
      descBullets: [
        "Analyzed simulated security incidents and enterprise-level attack scenarios",
        "Learned SOC workflows, risk assessment, and cybersecurity best practices",
        "Gained hands-on experience in threat detection, log analysis, and incident investigation"
      ]
    },
    {
      role: "Cybersecurity Job Simulation",
      company: "Tata Group (Forage)",
      companylogo: require("./assets/images/tataLogo.webp"),
      date: "2025",
      desc: "Performed security analysis based on enterprise attack scenarios.",
      descBullets: [
        "Performed security analysis on simulated enterprise attack scenarios",
        "Identified vulnerabilities and explored mitigation strategies for improving security",
        "Practiced SOC analyst workflows, incident investigation, and security reporting"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "Hands-on cybersecurity & web development projects I have built",
  projects: [
    {
      image: require("./assets/images/civicSync.jpg"),
      projectName: "Civic-Sync",
      projectDesc:
        "A comprehensive platform featuring:\n• Dashboard and analytics\n• File upload for issue documentation\n• Interactive map visualization\n• Real-time notifications\nBuilt using MongoDB, Express.js, React.js, and Node.js with modern AI capabilities.",
      footerLink: [
        { name: "Visit Website", url: "https://civic-sense-green.vercel.app/" }
      ]
    },
    {
      image: require("./assets/images/nimmaMitra.png"),
      projectName: "Nimma-Mitra",
      projectDesc:
        "An AI-powered Resume Screening & Career Intelligence platform built for our department to help students improve resumes, analyze skills, and prepare for careers.\n\nTech Stack: Python, React.js, Next.js, TailwindCSS, MongoDB, OpenAI APIs.\n\nFeatures:\n• ATS scoring\n• Resume analysis\n• Job matching\n• AI interviewer\n• Skill extraction\n• Career roadmap generation",
      footerLink: [
        { name: "Visit Website", url: "https://resume-ats-frontend-five.vercel.app/" }
      ]
    },
    {
      image: require("./assets/images/aegisProject.jpg"),
      projectName: "AEGIS — ML-Based Keylogger Detection System",
      projectDesc:
        "An AI-powered cybersecurity project designed to detect suspicious keylogger activity using Machine Learning and real-time monitoring.\n\nTech Stack: Python, Scikit-learn, Streamlit, Psutil, Plotly, Pandas, Pynput.\n\nFeatures:\n• ML-based threat detection (Random Forest & Isolation Forest)\n• Real-time system and process monitoring\n• Interactive Streamlit dashboard with analytics\n• Telegram & Email alert system\n• Keystroke forensic analysis and logging\n• Fake keylogger simulation for testing\nBuilt to explore real-world SOC workflows and endpoint security monitoring.",
      footerLink: [{ name: "View Code", url: "https://github.com/yashuhb18/ai-keylogger-detection-system" }]
    },
    {
      image: require("./assets/images/periodicTable.png"),
      projectName: "Interactive 3D Periodic Table",
      projectDesc:
        "A visually immersive 3D periodic table built to explore chemistry in a modern and interactive way.\n\nTech Stack: HTML5, CSS3, JavaScript, Anime.js.\n\nFeatures:\n• Multiple 3D layouts (Table, Sphere, Helix, Grid)\n• Interactive element cards with details\n• Smooth animations & mouse-controlled rotation\n• Responsive glass-morphism UI\n• 60fps performance optimization\nBuilt to explore creative frontend and experimental web experiences.",
      footerLink: [{ name: "View Code", url: "https://github.com/yashuhb18/periodic-table" }]
    },
    {
      image: require("./assets/images/networkSecurityAI.png"),
      projectName: "AI-Powered Network Security Incident Response System",
      projectDesc:
        "An AI-driven cybersecurity system developed to analyze network security incidents and generate automated response recommendations.\n\nTech Stack: Python, Scikit-learn, Streamlit, Pandas, NumPy.\n\nFeatures:\n• Detection of DoS, Probe, R2L, and U2R attacks\n• Anomaly detection using Isolation Forest\n• Severity-based alerts and automated response recommendations\n• Real-time network traffic analysis & incident escalation\n• ML-based attack classification using Random Forest\nBuilt using the KDD Cup dataset for advanced threat modeling.",
      footerLink: [
        // { name: "View Project", url: "" }
      ]
    },
    {
      image: require("./assets/images/splunkLab.webp"),
      projectName: "Splunk Log Monitoring & SOC Simulation Lab",
      projectDesc:
        "A hands-on cybersecurity lab focused on log collection, monitoring, and basic SOC operations using Splunk.\n\nTech Stack: Splunk, Windows 10, VirtualBox, Networking.\n\nFeatures:\n• Configured host and VM communication\n• Integrated systems for log monitoring\n• Explored log collection and forwarding\n• Simulated basic SOC workflows\nBuilt to gain practical exposure to incident visibility and defensive security.",
      footerLink: [
        // { name: "View Project", url: "" }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Certifications & Achievements 🏆"),
  subtitle:
    "Certifications and simulations that validate my cybersecurity and networking knowledge",

  achievementsCards: [
    {
      title: "Introduction to Cybersecurity – Cisco Academy",
      subtitle:
        "Learned cybersecurity fundamentals, threats, and network security principles through Cisco's official program.",
      image: require("./assets/images/ciscoLogo.webp"),
      imageAlt: "Cisco Academy Logo",
      footerLink: [
        // { name: "View Certificate", url: "" }
      ]
    },
    {
      title: "Computer Networking – Coursera",
      subtitle:
        "Studied TCP/IP, OSI model, and IP addressing fundamentals through Coursera's structured learning path.",
      image: require("./assets/images/courseraLogo.webp"),
      imageAlt: "Coursera Logo",
      footerLink: [
        // { name: "View Certificate", url: "" }
      ]
    },
    {
      title: "Cybersecurity Job Simulation – Commonwealth Bank",
      subtitle:
        "Completed tasks in incident response, data analysis, and security awareness. Gained exposure to penetration testing concepts and SOC workflows.",
      image: require("./assets/images/commonwealthLogo.webp"),
      imageAlt: "Commonwealth Bank Logo",
      footerLink: [
        // { name: "View Certificate", url: "" }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true — enable once you add a resume link
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Interested in collaborating, discussing projects, or talking about cybersecurity and tech? Feel free to connect — always open to learning and meaningful conversations.",
  number: "+91-8050614849",
  email_address: "yashuhb18@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
