
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, Code2,
  Layers3, Database, Globe2, ChevronDown, Sparkles,
  Terminal, Server, CheckCircle2
} from 'lucide-react';
import './styles.css';

const skills = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI']
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Joi']
  },
  {
    title: 'Database',
    icon: Database,
    items: ['MongoDB', 'MySQL', 'Sequelize']
  },
  {
    title: 'Tools & Workflow',
    icon: Layers3,
    items: ['Git', 'GitHub', 'Vite', 'i18next', 'React Router']
  }
];

const projects = [
  {
    number: '01',
    type: 'BUSINESS WEBSITE',
    title: 'Phoenix Logistics',
    description:
      'A professional logistics and warehousing website featuring bilingual Arabic and English support, responsive layouts, service pages and a quote-request system.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express'],
    link: 'https://phoenixlogistics-eg.com/',
    linkLabel: 'Live Website',
    visual: 'phoenix'
  },
  {
    number: '02',
    type: 'TEAM PROJECT',
    title: 'Faculty Website',
    description:
      'A university faculty website developed collaboratively by a five-member team, featuring bilingual Arabic and English content, responsive layouts and RTL/LTR support.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'React Router', 'i18next'],
    link: 'https://mohamed-elkhawalka.github.io/faculty-website/',
    github: 'https://github.com/Mohamed-Elkhawalka/faculty-website',
    linkLabel: 'Live Demo',
    visual: 'faculty'
  },
  {
    number: '03',
    type: 'BACKEND DEVELOPMENT',
    title: 'Backend API Projects',
    description:
      'Backend development projects involving MVC architecture, RESTful APIs, database integration, validation and JWT authentication.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Sequelize', 'JWT', 'Joi'],
    link: 'https://github.com/mohamed42005',
    github: 'https://github.com/mohamed42005',
    linkLabel: 'GitHub Profile',
    visual: 'backend'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const nav = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact']
  ];

  return (
    <div className="site-shell">

      {/* NAVIGATION */}
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home">
            <span className="brand-mark">M<span>.</span></span>
            <span>MOHAMED AYMAN</span>
          </a>

          <div className={"nav-links " + (menuOpen ? "open" : "")}>
            {nav.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>

          <a className="nav-cta" href="#contact">
            Let's talk <ArrowUpRight size={15}/>
          </a>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <Menu/>
          </button>
        </nav>
      </header>

      <main>

        {/* HERO */}
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot"/>
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <h1>
              Building digital<br/>
              <span className="gradient-text">experiences</span><br/>
              that make an impact<span className="accent">.</span>
            </h1>

            <p className="hero-sub">
              Hey, I'm <strong>Mohamed Ayman</strong> — a Full Stack
              Developer focused on creating clean, responsive and
              useful web applications.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                Explore my work <ArrowUpRight size={17}/>
              </a>

              <a className="btn btn-ghost" href="#contact">
                Get in touch
              </a>
            </div>

            <div className="hero-meta">
              <span>BASED IN EGYPT</span>
              <span className="meta-line"/>
              <span>FRONTEND · BACKEND · WEB</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one"/>
            <div className="orbit orbit-two"/>
            <div className="orbit orbit-three"/>

            <div className="code-window">
              <div className="window-top">
                <div className="window-dots">
                  <i/><i/><i/>
                </div>
                <span>developer.js</span>
                <span className="window-lock">⌘</span>
              </div>

              <div className="code-body">
                <div className="code-line">
                  <span className="ln">01</span>
                  <span className="purple">const</span>{' '}
                  <span className="blue">developer</span> = {'{'}
                </div>

                <div className="code-line indent">
                  <span className="ln">02</span>
                  <span className="cyan">name</span>: 
                  <span className="green"> "Mohamed Ayman"</span>,
                </div>

                <div className="code-line indent">
                  <span className="ln">03</span>
                  <span className="cyan">role</span>:
                  <span className="green"> "Full Stack Dev"</span>,
                </div>

                <div className="code-line indent">
                  <span className="ln">04</span>
                  <span className="cyan">passion</span>:
                  <span className="green"> "Building for web"</span>,
                </div>

                <div className="code-line indent">
                  <span className="ln">05</span>
                  <span className="cyan">focus</span>: [
                  <span className="green">"React"</span>,
                  <span className="green"> "Node.js"</span>]
                </div>

                <div className="code-line">
                  <span className="ln">06</span>
                  {'}'};
                </div>

                <div className="code-line blank">
                  <span className="ln">07</span>
                </div>

                <div className="code-line">
                  <span className="ln">08</span>
                  <span className="purple">let</span>{' '}
                  <span className="blue">building</span> =
                  <span className="orange"> true</span>;
                </div>

                <div className="cursor-line">
                  <span className="ln">09</span>
                  <span className="typing-cursor"/>
                </div>
              </div>
            </div>

            <div className="float-card float-top">
              <span className="float-icon"><Code2 size={17}/></span>
              <div>
                <b>Clean code</b>
                <small>Built with purpose</small>
              </div>
            </div>

            <div className="float-card float-bottom">
              <span className="float-icon green-icon">
                <Globe2 size={17}/>
              </span>
              <div>
                <b>Web focused</b>
                <small>Ideas into products</small>
              </div>
            </div>

            <div className="hero-orb">
              <Terminal size={27}/>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO DISCOVER</span>
            <ChevronDown size={15}/>
          </a>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="container">
            <div className="section-kicker">01 / ABOUT ME</div>

            <div className="about-grid">
              <h2>
                Curious by nature.<br/>
                <span className="muted-heading">Developer by choice.</span>
              </h2>

              <div className="about-copy">
                <p>
                  I'm a Computer & Communication Engineering student
                  at Alexandria National University with a strong
                  interest in software development and building for the web.
                </p>

                <p>
                  I enjoy turning ideas into practical digital experiences
                  — from polished user interfaces to backend systems
                  that make applications work smoothly.
                </p>

                <div className="about-note">
                  <Sparkles size={17}/>
                  <span>
                    Always learning, always building, and always
                    looking for the next challenge.
                  </span>
                </div>
              </div>
            </div>

            <div className="stats-row">
              <div className="stat">
                <strong>01<span>+</span></strong>
                <small>Live business website</small>
              </div>

              <div className="stat">
                <strong>03<span>+</span></strong>
                <small>Development projects</small>
              </div>

              <div className="stat">
                <strong>Full<span> Stack</span></strong>
                <small>Development focus</small>
              </div>

              <div className="stat">
                <strong>∞</strong>
                <small>Things to learn</small>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="section-kicker">02 / WHAT I WORK WITH</div>
                <h2>
                  Tools of the <span className="gradient-text">trade.</span>
                </h2>
              </div>

              <p>
                The technologies I use to bring ideas to life,
                build reliable applications and keep improving my craft.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((group, i) => {
                const Icon = group.icon;

                return (
                  <article className="skill-card" key={group.title}>
                    <div className="skill-card-top">
                      <span className="skill-icon">
                        <Icon size={20}/>
                      </span>
                      <span className="skill-index">0{i + 1}</span>
                    </div>

                    <h3>{group.title}</h3>

                    <div className="skill-tags">
                      {group.items.map(item => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="section-kicker">03 / SELECTED WORK</div>
                <h2>
                  Things I've <span className="gradient-text">built.</span>
                </h2>
              </div>

              <p>
                A selection of projects where I put my skills
                into practice and learned by building real things.
              </p>
            </div>

            <div className="projects-list">
              {projects.map(p => (
                <article className="project-card" key={p.number}>

                  <div className={`project-visual ${p.visual}`}>
                    <div className="visual-grid"/>

                    {p.visual === 'phoenix' ? (
                      <div className="mock-site">
                        <div className="mock-nav">
                          <b>PHOENIX<span>.</span></b>
                          <i/><i/><i/>
                        </div>

                        <div className="mock-hero">
                          <small>LOGISTICS & WAREHOUSING</small>
                          <strong>
                            Moving your<br/>business forward.
                          </strong>
                          <em>Reliable logistics solutions</em>
                          <div className="mock-button"/>
                        </div>

                        <div className="mock-blocks">
                          <i/><i/><i/>
                        </div>
                      </div>
                    ) : p.visual === 'faculty' ? (
                      <div className="faculty-art">
                        <div className="faculty-window">
                          <div className="faculty-bar">
                            <i/><i/><i/>
                          </div>

                          <div className="faculty-layout">
                            <div/>
                            <section>
                              <b>Faculty of</b>
                              <strong>
                                Computers &<br/>Information
                              </strong>
                              <small>Learn · Build · Innovate</small>
                            </section>
                          </div>

                          <div className="faculty-foot">
                            <i/><i/><i/>
                          </div>
                        </div>

                        <span className="lang-chip">EN / AR</span>
                      </div>
                    ) : (
                      <div className="terminal-art">
                        <div className="terminal-head">
                          <i/><i/><i/>
                          <span>api — server</span>
                        </div>

                        <div className="terminal-code">
                          <p><b>$</b> npm run dev</p>
                          <p className="term-green">✓ Server running</p>
                          <p><span>GET</span> /api/products</p>
                          <p className="term-green">200 OK · 24ms</p>
                          <p><span>POST</span> /api/auth/login</p>
                          <p className="term-purple">JWT token created</p>
                          <p className="term-muted">// ready for requests_</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="project-info">
                    <div className="project-overline">
                      <span>{p.number}</span>
                      <span>{p.type}</span>
                    </div>

                    <h3>{p.title}</h3>

                    <p>{p.description}</p>

                    <div className="project-tags">
                      {p.stack.map(s => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <a
                        className="project-link"
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {p.linkLabel}
                        <ArrowUpRight size={16}/>
                      </a>

{p.github && (
                        <a
                          className="project-link"
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub Repository
                          <Github size={16}/>
                        </a>
                      )}
                    </div>
                  </div>

                </article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="section approach-section">
          <div className="container approach-inner">
            <div>
              <div className="section-kicker">04 / HOW I WORK</div>
              <h2>
                Good work is built<br/>
                on <span className="gradient-text">good thinking.</span>
              </h2>
            </div>

            <div className="approach-points">
              <div>
                <CheckCircle2/>
                <section>
                  <b>Understand the goal</b>
                  <p>
                    Start with the problem, the people and
                    what success should look like.
                  </p>
                </section>
              </div>

              <div>
                <CheckCircle2/>
                <section>
                  <b>Build with care</b>
                  <p>
                    Focus on clear structure, responsive design
                    and maintainable code.
                  </p>
                </section>
              </div>

              <div>
                <CheckCircle2/>
                <section>
                  <b>Keep improving</b>
                  <p>
                    Test, learn and refine the details
                    that make a product better.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-glow"/>

              <div className="section-kicker">05 / GET IN TOUCH</div>

              <h2>
                Have a project<br/>
                in <span className="gradient-text">mind?</span>
              </h2>

              <p>
                I'm open to freelance opportunities, collaborations
                and interesting ideas. Let's build something meaningful.
              </p>

              <a
                className="btn btn-primary contact-btn"
                href="mailto:medomemo2005@gmail.com"
              >
                Start a conversation <ArrowUpRight size={17}/>
              </a>

              <div className="contact-socials">
                <a href="mailto:medomemo2005@gmail.com">
                  <Mail size={17}/> Email <ArrowUpRight size={14}/>
                </a>

                <a
                  href="https://github.com/mohamed42005"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17}/> GitHub <ArrowUpRight size={14}/>
                </a>

                <a
                  href="https://www.linkedin.com/in/mohamed-ayman-7916a4359/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">
            <span className="brand-mark">M<span>.</span></span>
            <span>MOHAMED AYMAN</span>
          </a>

          <span>Designed & built with care.</span>

          <a href="#home" className="back-top">
            BACK TO TOP ↑
          </a>
        </div>

        <div className="container copyright">
          © {new Date().getFullYear()} Mohamed Ayman. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);
