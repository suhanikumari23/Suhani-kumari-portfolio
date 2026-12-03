import './App.css';

function App() {
  const skills = [
    { name: 'HTML', level: 65 },
    { name: 'CSS', level: 55 },
    { name: 'JavaScript', level: 35 },
    { name: 'React', level: 20 },
    { name: 'Java', level: 35 },
    { name: 'Git & GitHub', level: 25 },
  ];

  const projects = [
    {
      title: 'Student SPA',
      description:
        'A React website with multiple pages and navigation.',
      tech: 'React • JavaScript • CSS',
    },
    {
      title: 'GitHub Explorer',
      description:
        'A React application to search and explore GitHub profiles.',
      tech: 'React • API • CSS',
    },
  ];

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">&lt;/dev&gt;</a>

        <div className="nav-links">
          <a href="#home">home()</a>
          <a href="#about">about()</a>
          <a href="#skills">skills()</a>
          <a href="#projects">projects()</a>
          <a href="#experience">experience()</a>
          <a href="#contact">contact()</a>
        </div>
      </nav>

      {/* HOME */}
<section id="home" className="hero">
  <p className="code-text">console.log("Portfolio");</p>

  <h1 className="hero-name">Suhani Kumari</h1>
  <br></br>
  <h2 className="hero-role">
    CSE Student | Frontend Developer
  </h2>

  <p className="hero-description">
    I am learning to build creative, responsive
    and user-friendly web applications.
  </p>

  <a href="/resume.pdf" download className="resume-btn">
  <span className="download-icon">↓</span>
    Download_resume()
  </a>
  <br></br>
  <a href="#projects" className="projects-btn">
  🚀 view_projects()
  </a>

  <a href="#about" className="scroll-text">
    scroll.down()
    <span>↓</span>
  </a>
</section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2 className="section-title">&lt;about_me /&gt;</h2>

        <div className="about-content">
          <div>
            <h3>class Developer {'{'}</h3>

            <p>
              I'm Suhani Kumari, a Computer Science Engineering
              student interested in frontend development.
              I enjoy learning new technologies and creating
              websites through practical projects.
            </p>

            <p>
              I enjoy learning new technologies, improving my problem-solving skills, and building creative projects. I am always eager to explore new opportunities and grow as a developer.
            </p>

            <p>📍Hyderabad, Telangana</p>
            <p>📚B.Tech – CSE</p>
            <p>🎓2028</p>

            <h3>{'}'}</h3>
          </div>

          <div className="about-card">
            <h3>My Journey</h3>
            <p>My journey in technology began with curiosity and a passion for creativity.
             I enjoy exploring new ideas, accepting challenges, and discovering new possibilities.
            Every experience helps me grow, improve, and become more confident.
            My goal is to turn creative ideas into meaningful digital experiences.</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2 className="section-title">skills.json</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <div className="skill-heading">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>

              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2 className="section-title">featured.projects()</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span>{project.tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <h2 className="section-title">learning.history[]</h2>

        <div className="experience-card">
          <h3>B.Tech – Computer Science Engineering</h3>
          <p>Sree Dattha Institute of Engineering and Science</p>
          <p>2024 – 2028 (expected)</p>
          <span>Computer Science • Programming • Web Development</span>
        </div>

        <div className="experience-card">
          <h3>Frontend Development Learning</h3>
          <p>Practising HTML, CSS, JavaScript and React.</p>
          <span>Self-learning • Practical Projects</span>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2 className="section-title">contact.init()</h2>

        <div className="contact-content">
          <div>
            <h3>Let's connect!</h3>
            <p>
              I'm interested in learning, collaborating
              and working on useful projects.
            </p>
          </div>

          <div className="contact-box">
            <p>Email: <a href="mailto:suhanikumari5124@gmail.com">suhanikumari5124@gmail.com</a></p>
            <p>GitHub: <a href="https://github.com/suhanikumari" target="_blank" rel="noopener noreferrer">suhanikumari</a></p>
            <p>LinkedIn: <a href="https://www.linkedin.com/in/suhanikumari" target="_blank" rel="noopener noreferrer">suhanikumari</a></p>
          </div>
        </div>
      </section>

      <footer>
        <p>Designed and built by Suhani Kumari</p>
      </footer>

    </div>
  );
}

export default App;