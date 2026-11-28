import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search, Mail, ArrowUpRight,
  Code2, Layers, BriefcaseBusiness, GraduationCap,
  Menu, X, ExternalLink, MapPin
} from "lucide-react";
import "./index.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Download } from "lucide-react";

const projects = [
  {
    name: "Briller Technology",
    category: "Company Website",
    description: "A company website developed from scratch with responsive layouts, reusable components and interactive UI.",
    tech: ["React", "Vite", "Framer Motion", "EmailJS"],
    live: "https://brillertec.com/",
    github: "https://github.com/Shivchran/briller-technology",
    type: "Frontend"
  },
  {
    name: "Nishu Tiwari",
    category: "Personal Brand Website",
    description: "A responsive creator website featuring profile information, video showcase, social gallery and contact sections.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "EmailJS"],
    live: "https://inishutiwari.universalkhabar.com/",
    github: "https://github.com/Shivchran/nishu-tiwari-website",
    type: "Frontend"
  },
  {
    name: "Punching Machine",
    category: "Employee Attendance System",
    description: "An attendance application with employee authentication, check-in/check-out workflows and attendance records.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://punching-machine.vercel.app/",
    github: "",
    type: "Full Stack"
  },
  {
    name: "Prank With Friends",
    category: "Interactive Web Application",
    description: "A full-stack prank application with user accounts, personalized shareable links and a dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://soulmatecheck.universalkhabar.com/",
    github: "https://github.com/Shivchran/Prank-With-Friends",
    type: "Full Stack"
  },
  {
    name: "Zero Kata",
    category: "AI Tic-Tac-Toe Game",
    description: "An interactive Tic-Tac-Toe game with an AI opponent and custom game logic.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://zero-kata-zuu3.onrender.com/ai.html",
    github: "",
    type: "Frontend"
  },
  {
    name: "SprintDesk",
    category: "Web Application",
    description: "A deployed web application. Explore the live interface.",
    tech: ["Web Development"],
    live: "https://sprintdesk-plum.vercel.app/login",
    github: "",
    type: "Web App"
  }
];

const skills = [
  "HTML5", "CSS3", "JavaScript", "React.js",
  "Tailwind CSS", "React Router", "Framer Motion",
  "Node.js", "Express.js", "REST APIs", "MongoDB",
  "Mongoose", "Git", "GitHub", "Postman"
];

const experiences = [
  {
    role: "Frontend Developer & Hardware / Networking Engineer",
    company: "Briller Technology",
    date: "July 2025 – Present",
    points: [
      "Developed the company website from scratch.",
      "Work with frontend technologies to build responsive web interfaces.",
      "Handle hardware, networking and day-to-day IT support."
    ]
  },
  {
    role: "Supervisor",
    company: "Kanodia Global",
    date: "January 2025 – March 2025",
    points: [
      "Handled data entry, operational records and quality checks.",
      "Prepared audit reports and supported daily operations."
    ]
  },
  {
    role: "Office Operations",
    company: "Post Office (Outsourced)",
    date: "February 2022 – January 2025",
    points: [
      "Supported daily office and administrative operations."
    ]
  }
];

function App() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    const query = search.toLowerCase().trim();

    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        [
          project.name,
          project.category,
          project.description,
          project.type,
          ...project.tech
        ].join(" ").toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "All" || project.type === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  const goToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-mark">S</span>
          <span>Sachin<span className="brand-dot">.</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            className="nav-contact"
            href="mailto:sachinupmanyu161198@gmail.com"
          >
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="availability">
            <span className="availability-dot" />
            Open to Work · Frontend Developer
          </div>

          <div className="google-word">
            <span>S</span><span>a</span><span>c</span><span>h</span>
            <span>i</span><span>n</span>
          </div>

          <h1>Building digital experiences that matter.</h1>

          <p className="hero-description">
            I'm a Frontend Developer focused on React.js, creating
            responsive websites and practical web applications.
          </p>

          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search my projects, skills, technologies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") goToProjects();
              }}
            />
            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
            <button className="search-icon" onClick={goToProjects}>
              <Search size={18} />
            </button>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore Projects <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
            <a href="/Sachin-Upmanyu-Frontend-CV.pdf"
              download="Sachin-Upmanyu-Frontend-CV.pdf"
              className="secondary-btn"
            >
            <Download size={17} />
             Download CV
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={15} /> Gurugram, Haryana, India
          </div>
        </motion.div>

        <div className="hero-decoration decoration-one" />
        <div className="hero-decoration decoration-two" />
      </section>

      <section className="quick-stats">
        <div><strong>6+</strong><span>Web Projects</span></div>
        <div><strong>React</strong><span>Primary Frontend</span></div>
        <div><strong>MCA</strong><span>Final Year</span></div>
        <div><strong>2025</strong><span>Briller Experience</span></div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <span className="eyebrow">INTRODUCTION</span>
          <h2>About Me</h2>
          <p>A little about my journey and what I do.</p>
        </div>
        
<div className="about-card">
  <div className="profile-image-wrapper">
    <img
      src="/sachin-profile.jpg"
      alt="Sachin Upmanyu - Frontend Developer"
      className="profile-image"
    />
  </div>

  <div className="about-content">
    <span className="eyebrow">ABOUT ME</span>
    <h3>Hi, I'm Sachin Upmanyu.</h3>

    <h4>Frontend Developer | React.js</h4>

    <p>
      I'm a developer with hands-on experience building
      responsive websites and web applications using React.js
      and modern JavaScript.
    </p>

    <p>
      I developed the Briller Technology website from scratch
      and continue building projects to improve my development skills.
      I also have professional experience in IT hardware,
      networking and technical support.
    </p>

    <a href="#contact" className="primary-btn">
      Let's Connect
    </a>
  </div>
</div>

      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <span className="eyebrow">MY TOOLKIT</span>
          <h2>Skills & Technologies</h2>
          <p>Technologies I use across my development projects.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-chip"
              key={skill}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.025 }}
            >
              <Code2 size={17} /> {skill}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <span className="eyebrow">SELECTED WORK</span>
          <h2>Projects</h2>
          <p>Some of the websites and applications I've worked on.</p>
        </div>

        <div className="project-controls">
          <div className="filter-buttons">
            {["All", "Frontend", "Full Stack", "Web App"].map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "filter-active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="project-count">
            {filteredProjects.length} projects found
          </span>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
            >
              <div className="project-top">
                <div className="project-symbol"><Layers size={24} /></div>
                <span className="project-type">{project.type}</span>
              </div>

              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Demo <ExternalLink size={15} />
                </a>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Code2 size={17} /> GitHub
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="empty-state">
            <Search size={28} />
            <h3>No matching projects found</h3>
            <p>Try another project name or technology.</p>
            <button onClick={() => {
              setSearch("");
              setActiveFilter("All");
            }}>
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-heading">
          <span className="eyebrow">MY JOURNEY</span>
          <h2>Experience</h2>
          <p>My professional experience and responsibilities.</p>
        </div>

        <div className="timeline">
          {experiences.map((job) => (
            <div className="timeline-item" key={job.company}>
              <div className="timeline-marker" />
              <div className="experience-card">
                <div className="experience-top">
                  <div>
                    <h3>{job.role}</h3>
                    <h4>{job.company}</h4>
                  </div>
                  <span>{job.date}</span>
                </div>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section education-section">
        <div className="section-heading">
          <span className="eyebrow">ACADEMICS</span>
          <h2>Education</h2>
        </div>

        <div className="education-grid">
          <div className="education-card">
            <GraduationCap size={25} />
            <span>2024 – 2026</span>
            <h3>Master of Computer Applications (MCA)</h3>
            <p>Kurukshetra University</p>
            <small>Final Result Awaited</small>
          </div>
          <div className="education-card">
            <GraduationCap size={25} />
            <span>2017 – 2020</span>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>IB College, Panipat</p>
            <small>Kurukshetra University</small>
          </div>
        </div>

        <div className="achievement">
          <BriefcaseBusiness size={21} />
          <div>
            <strong>Achievement & Interests</strong>
            <p>Registered Member – Archery Association of India · Recurve Archery</p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <span className="eyebrow">LET'S CONNECT</span>
        <h2>Have a project or opportunity in mind?</h2>
        <p>I'm open to frontend developer opportunities and meaningful collaborations.</p>

        <a className="contact-button" href="mailto:sachinupmanyu161198@gmail.com">
          <Mail size={18} /> Get in Touch
        </a>

        <div className="social-links">
  <a
    href="https://github.com/Shivchran"
    target="_blank"
    rel="noreferrer"
  >
    <FaGithub /> GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/sachin-upmanyu-web-devleloper/"
    target="_blank"
    rel="noreferrer"
  >
    <FaLinkedin /> LinkedIn
  </a>

  <a href="mailto:sachinupmanyu161198@gmail.com">
    <Mail /> Email
  </a>
</div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">S</span>
          <span>Sachin<span className="brand-dot">.</span></span>
        </a>
        <p>Designed & built by Sachin Upmanyu</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default App;