/**
 * ============================================================
 *  PORTFOLIO DATA — EDIT THIS FILE TO CUSTOMIZE YOUR PORTFOLIO
 * ============================================================
 *
 *  Replace placeholder values with your own information.
 *  All paths are relative to the project root.
 *  No backend required — this is a purely static site.
 */

const PORTFOLIO_DATA = {

  /* ── PERSONAL INFO ── */
  personal: {
    fullName: "Deepak Singh",
    hostname: "deepak",
    email: "ddeepakkumar847105@gmail.com",
    phone: "+91 8928 311 874",
    location: "India",
    resumePDF: "Deepak_Resume.pdf",
  },

  /* ── SOCIAL LINKS ── */
  links: {
    github:    "https://github.com/Singhdeepak442005",
    linkedin:  "https://www.linkedin.com/in/singhdeepak442005",
    tryhackme: "https://tryhackme.com/p/kingdomindian67",
  },

  /* ── META / SEO ── */
  meta: {
    title: "Deepak Singh - Cybersecurity Portfolio",
    description: "Cybersecurity Researcher focused on Web Application Security, Vulnerability Assessment, Bug Bounty Hunting, and Ethical Hacking.",
    keywords: "cybersecurity, ethical hacking, portfolio, penetration testing, bug bounty, web application security",
    author: "Deepak Singh",
    ogTitle: "Deepak Singh - Cybersecurity Portfolio",
    ogDescription: "Cybersecurity Researcher focused on Web Application Security, Vulnerability Assessment, Bug Bounty Hunting, and Ethical Hacking.",
    ogUrl: "index.html",
    canonical: "index.html",
  },

  /* ── ABOUT / TERMINAL SUMMARY ── */
  about: {
    headline: "Cybersecurity Researcher focused on Web Application Security, Vulnerability Assessment, Bug Bounty Hunting, and Ethical Hacking.",
    summary:
      "Cybersecurity Researcher focused on Web Application Security, Vulnerability Assessment, Bug Bounty Hunting, and Ethical Hacking. " +
      "Passionate about identifying real-world security issues and continuously improving cybersecurity skills.",
    skills: "Web App Security · Penetration Testing · Vulnerability Assessment · Bug Bounty Hunting · Digital Forensics",
  },

  /* ── CONTACT (shown in contact.sh window) ── */
  contact: {
    email:    "ddeepakkumar847105@gmail.com",
    phone:    "",
    linkedin: "https://www.linkedin.com/in/singhdeepak442005",
    github:   "https://github.com/Singhdeepak442005",
    tryhackme: "https://tryhackme.com/p/kingdomindian67",
    location: "India",
    status:   "Open to Cybersecurity Internship, Security Research, Bug Bounty, and Entry-Level Cybersecurity Opportunities.",
  },

  /* ── SKILLS (shown in terminal) ── */
  skills: [
    "Web Application Security",
    "Vulnerability Assessment",
    "Penetration Testing",
    "Bug Bounty Hunting",
    "Ethical Hacking",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "MySQL",
    "Burp Suite",
    "OWASP Top 10",
    "Kali Linux",
    "Nmap",
    "FFUF",
    "Gobuster",
    "Git",
    "Linux",
    "Cryptography",
    "Networking",
    "Security Research",
    "Technical Documentation",
  ],

  /* ── PROJECTS ── */
  projects: [
    {
      title: "Web Application Security Assessment",
      description: "Performed security testing on web applications to identify vulnerabilities such as XSS, IDOR, Authentication Issues, Security Misconfigurations, and Information Disclosure following the OWASP Top 10 methodology.",
      language: "Burp Suite • OWASP Top 10 • Kali Linux • Nmap • FFUF • Gobuster",
      langColor: "#A55FD8",
      icon: "🔍",
      iconBg: "rgba(165, 95, 216, 0.18)",
    },
    {
      title: "Bug Bounty Research",
      description: "Conducted responsible vulnerability research on real-world applications through manual reconnaissance, endpoint analysis, authentication testing, and responsible vulnerability disclosure.",
      language: "Burp Suite • Kali Linux • FFUF • Subfinder • Git",
      langColor: "#E15B70",
      icon: "🐞",
      iconBg: "rgba(225, 91, 112, 0.18)",
    },
    {
      title: "TryHackMe Learning Journey",
      description: "Completed numerous hands-on cybersecurity labs covering Linux, Networking, Web Security, Privilege Escalation, Active Directory, and Penetration Testing. Ranked in the Top 7% globally.",
      language: "TryHackMe • Linux • Networking • Web Security",
      langColor: "#55C5E5",
      icon: "🎓",
      iconBg: "rgba(85, 197, 229, 0.18)",
    },
    {
      title: "File Integrity Monitor",
      description: "Developed a file integrity monitoring tool that detects unauthorized file modifications by generating and comparing SHA-256 hashes.",
      language: "Python • SHA-256 • Hashlib",
      langColor: "#74C37E",
      icon: "🛡️",
      iconBg: "rgba(116, 195, 126, 0.18)",
    },
    {
      title: "Password Strength Checker",
      description: "Developed a password strength analyzer that evaluates password complexity, detects weak passwords, and provides security recommendations.",
      language: "Python",
      langColor: "#F0A500",
      icon: "🔐",
      iconBg: "rgba(240, 165, 0, 0.18)",
    },
    {
      title: "Port Scanner",
      description: "Built a network port scanner capable of identifying open TCP ports and assisting in basic network reconnaissance.",
      language: "Python • Socket Programming",
      langColor: "#4DB6AC",
      icon: "📡",
      iconBg: "rgba(77, 182, 172, 0.18)",
    },
    {
      title: "Caesar Cipher Encryption Tool",
      description: "Developed a command-line cryptography application capable of encrypting and decrypting text using the Caesar Cipher algorithm.",
      language: "Python",
      langColor: "#8E44AD",
      icon: "🧩",
      iconBg: "rgba(142, 68, 173, 0.18)",
    },
    {
      title: "Hotel Booking Website",
      description: "Developed a hotel booking system featuring room listings, user authentication, reservation management, and responsive design.",
      language: "HTML • CSS • JavaScript • PHP • MySQL",
      langColor: "#2E7D32",
      icon: "🏨",
      iconBg: "rgba(46, 125, 50, 0.18)",
    },
    {
      title: "Tribal Marketplace Website",
      description: "An e-commerce platform created to help tribal artisans sell handmade products online. Includes product listing, user authentication, shopping cart, and order management.",
      language: "HTML • CSS • JavaScript • PHP • MySQL",
      langColor: "#E08B47",
      icon: "🛒",
      iconBg: "rgba(224, 139, 71, 0.2)",
    },
    {
      title: "Cybersecurity Portfolio Website",
      description: "A Kali Linux-inspired interactive portfolio featuring a functional terminal, desktop-style interface, project explorer, resume viewer, custom popups, and responsive UI.",
      language: "HTML • CSS • JavaScript • PHP",
      langColor: "#4F9DDE",
      icon: "💻",
      iconBg: "rgba(79, 157, 222, 0.2)",
    },
  ],

  /* ── EXPERIENCE ── */
  experience: [
    {
      initials: "CI",
      logoBg: "rgba(110, 120, 210, 0.15)",
      company: "CDZ Pvt. Ltd.",
      type: "Cyber Security Intern",
      roles: [
        {
          title: "Cyber Security Intern",
          dates: "2026",
        },
      ],
      skills:
        "Web Application Security Testing · Vulnerability Assessment · Python Security Projects · Cryptography · Secure Coding Practices · Security Research · Technical Documentation",
    },
    {
      initials: "CR",
      logoBg: "rgba(160, 90, 180, 0.15)",
      company: "Independent",
      type: "Cybersecurity Researcher",
      roles: [
        {
          title: "Cybersecurity Researcher (Independent)",
          dates: "2025 – Present",
        },
      ],
      skills:
        "Web Application Security Testing · Vulnerability Assessment · Bug Bounty Hunting · Manual Penetration Testing · API Security Testing · Authentication Testing · OWASP Top 10 Assessment · Security Research",
    },
    {
      initials: "BR",
      logoBg: "rgba(200, 95, 85, 0.15)",
      company: "Independent",
      type: "Bug Bounty Researcher",
      roles: [
        {
          title: "Bug Bounty Researcher",
          dates: "2025 – Present",
        },
      ],
      skills:
        "Manual Reconnaissance · Endpoint Discovery · Vulnerability Validation · Responsible Vulnerability Disclosure · Report Writing",
    },
    {
      initials: "TH",
      logoBg: "rgba(60, 160, 220, 0.15)",
      company: "TryHackMe",
      type: "Learner",
      roles: [
        {
          title: "TryHackMe Learner",
          dates: "2025 – Present",
        },
      ],
      skills:
        "Top 7% Global Ranking · Linux Administration · Networking · Web Security · Active Directory · Privilege Escalation · Penetration Testing Labs",
    },
  ],

  /* ── EDUCATION ── */
  education: [
    {
      initials: "MCA",
      logoBg: "rgba(100, 150, 255, 0.15)",
      institution: "Parul University",
      degree: "Master of Computer Applications (MCA)",
      dates: "2025 – Present",
      skills:
        "Vadodara, Gujarat, India · Currently Pursuing<br><br>Focus: Cybersecurity · Digital Forensics · Network Security · Web Application Security · Ethical Hacking",
    },
    {
      initials: "BCA",
      logoBg: "rgba(150, 200, 120, 0.15)",
      institution: "Tilak Maharashtra Vidyapeeth Pune, Maharashtra",
      degree: "Bachelor of Computer Applications (BCA)",
      dates: "Completed",
      skills:
        "India · Completed<br><br>Subjects: Programming Fundamentals · Database Management · Computer Networks · Web Technologies · Operating Systems",
    },
  ],

  /* ── CERTIFICATIONS ── */
  certifications: [
    {
      image: "assets/template/certifications.svg",
      caption: "Cyber Security Internship Certificate – CDZ Pvt. Ltd.",
    },
    {
      image: "assets/template/certifications.svg",
      caption: "Introduction to Cybersecurity – Cisco Networking Academy",
    },
    {
      image: "assets/template/certifications.svg",
      caption: "TryHackMe Learning Certificates",
    },
    {
      image: "assets/template/certifications.svg",
      caption: "File Integrity Monitor Project Certificate",
    },
    {
      image: "assets/template/certifications.svg",
      caption: "Password Strength Checker Project Certificate",
    },
    {
      image: "assets/template/certifications.svg",
      caption: "Port Scanner Project Certificate",
    },
    {
      image: "assets/template/certifications.svg",
      caption: "Caesar Cipher Encryption Project Certificate",
    },
    {
      image: "assets/template/certifications.svg",
      caption: "Academic / Workshop Certificates – Parul University",
    },
  ],
};
