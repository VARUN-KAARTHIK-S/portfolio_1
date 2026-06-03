import React, { useState, useEffect } from 'react';
import { Mail, Phone, ExternalLink, MapPin, CheckCircle2, ChevronRight, Award, BookOpen, Code2, Briefcase } from 'lucide-react';
import './index.css';

// SVG Icons for Github and LinkedIn since they aren't in lucide-react
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState(null); // null, 'submitting', 'success'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus(null), 5000);
    }, 1500);
  };

  return (
    <>
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <div className="nav-logo">
            Varun<span className="logo-last-name">&nbsp;Kaarthik S</span><span className="logo-dot">.</span>
          </div>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="container">
          
          {/* The image is currently looking for 'profile.jpg' in your public folder */}
          <img src="/profile.jpg" alt="Varun Kaarthik" className="hero-avatar" />
          
          <h1 className="hero-title">Hi, I'm <span>Varun Kaarthik S</span></h1>
          <p className="hero-subtitle">
            B.Tech CSBS Student | Aspiring Software Developer
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
          <div className="social-links">
            <a href="https://github.com/VARUN-KAARTHIK-S" target="_blank" rel="noreferrer"><GithubIcon /></a>
            <a href="https://www.linkedin.com/in/varun-kaarthik-s-504b89333/" target="_blank" rel="noreferrer"><LinkedinIcon /></a>
            <a href="mailto:varunkaarthik.s2024csbs@gmail.com"><Mail /></a>
          </div>
        </div>
      </section>

      {/* About & Education */}
      <section id="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="grid-2">
            <div className="card">
              <h3 style={{marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px'}}><BookOpen size={20} color="var(--color-primary)"/> Introduction</h3>
              <p style={{marginBottom: '16px'}}>
                I am a motivated B.Tech Computer Science and Business Systems (CSBS) student 
                with a strong interest in software development and real-world applications.
              </p>
              <p>
                I enjoy building practical web solutions and learning how technology supports 
                business processes. I am actively preparing for campus placements with a 
                focus on full-stack development and problem-solving skills.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px'}}><BookOpen size={20} color="var(--color-primary)"/> Education</h3>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">2024 - 2028</div>
                  <h4 className="timeline-title">B.Tech - Computer Science and Business Systems</h4>
                  <div className="timeline-subtitle">Sri Eshwar College of Engineering</div>
                  <p className="badge">CGPA: 7.96</p>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">Completed 2024</div>
                  <h4 className="timeline-title">Higher Secondary Education (HSC)</h4>
                  <div className="timeline-subtitle">RKR Higher Secondary School, Udumalpet</div>
                  <p className="badge">81.8%</p>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">Completed 2022</div>
                  <h4 className="timeline-title">SSLC</h4>
                  <div className="timeline-subtitle">RKR Higher Secondary School, Udumalpet</div>
                  <p className="badge">86.6%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="grid-2">
            <div className="card">
              <div className="skill-category">
                <h3 className="skill-category-title">Programming Languages</h3>
                <div className="skills-list">
                  <span className="skill-item">C</span>
                  <span className="skill-item">C++</span>
                  <span className="skill-item">Python</span>
                  <span className="skill-item">Java</span>
                </div>
              </div>
              <div className="skill-category">
                <h3 className="skill-category-title">Core Concepts</h3>
                <div className="skills-list">
                  <span className="skill-item">Data Structures & Algorithms</span>
                  <span className="skill-item">Object Oriented Programming</span>
                  <span className="skill-item">DBMS</span>
                </div>
              </div>
              <div className="skill-category">
                <h3 className="skill-category-title">Tools & Others</h3>
                <div className="skills-list">
                  <span className="skill-item">VS Code</span>
                  <span className="skill-item">GitHub</span>
                  <span className="skill-item">Excel</span>
                  <span className="skill-item">PowerPoint</span>
                  <span className="skill-item">Canva</span>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="skill-category">
                <h3 className="skill-category-title">Frontend Development</h3>
                <div className="skills-list">
                  <span className="skill-item">HTML</span>
                  <span className="skill-item">CSS</span>
                  <span className="skill-item">JavaScript</span>
                  <span className="skill-item">ReactJS</span>
                </div>
              </div>
              <div className="skill-category">
                <h3 className="skill-category-title">Backend Development</h3>
                <div className="skills-list">
                  <span className="skill-item">Node.js</span>
                  <span className="skill-item">Express.js</span>
                  <span className="skill-item">Spring Boot</span>
                  <span className="skill-item">Flask</span>
                </div>
              </div>
              <div className="skill-category">
                <h3 className="skill-category-title">Databases</h3>
                <div className="skills-list">
                  <span className="skill-item">MySQL</span>
                  <span className="skill-item">MongoDB</span>
                  <span className="skill-item">PostgreSQL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="card" style={{maxWidth: '800px', margin: '0 auto'}}>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">2025 | Full Time Internship</div>
                <h4 className="timeline-title" style={{fontSize: '1.5rem'}}>MERN Stack Intern</h4>
                <div className="timeline-subtitle" style={{color: 'var(--color-primary)', fontWeight: '500'}}>BYTS India</div>
                <ul className="project-features" style={{marginTop: '16px'}}>
                  <li>Developed full stack applications using React, Node.js, Express.js, and MongoDB.</li>
                  <li>Built secure REST APIs with authentication.</li>
                  <li>Created responsive and reusable React components.</li>
                  <li>Designed database schemas and backend architecture.</li>
                  <li>Implemented modern JavaScript development practices.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="grid-2">
            
            <div className="card project-card">
              <h3 className="project-title">AgriLog</h3>
              <p className="project-desc">A platform used to track farm details like expenses, sales reports, and net profit. Currently being used by my family to manage farm finances efficiently.</p>
              <div className="project-stack">
                <span className="badge">MERN Stack</span>
                <span className="badge">React</span>
                <span className="badge">Node.js</span>
                <span className="badge">MongoDB</span>
              </div>
              <div className="project-links">
                <a href="https://agrilogv2.vercel.app/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{padding: '8px 16px', fontSize: '0.9rem'}}>
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>

            <div className="card project-card">
              <h3 className="project-title">Self-Drive Car Rental System</h3>
              <p className="project-desc">A platform where users can pick a car, drive it themselves from one location to another, and leave it there.</p>
              <ul className="project-features">
                <li>Car Booking & Scheduling</li>
                <li>Location Tracking</li>
                <li>User Authentication</li>
              </ul>
              <div className="project-stack">
                <span className="badge">MERN Stack</span>
                <span className="badge">React</span>
                <span className="badge">Express.js</span>
              </div>
            </div>

            <div className="card project-card">
              <h3 className="project-title">Street Animal Care</h3>
              <p className="project-desc">A social impact application where volunteers can take photos of injured/stray animals with geotags, allowing willing rescuers to find and save them.</p>
              <ul className="project-features">
                <li>Geotagged Photo Uploads</li>
                <li>Volunteer Matching</li>
                <li>Location Tracking</li>
              </ul>
              <div className="project-stack">
                <span className="badge">MERN Stack</span>
                <span className="badge">In Development</span>
              </div>
            </div>

            <div className="card project-card">
              <h3 className="project-title">Smart Canteen Billing</h3>
              <p className="project-desc">A digital billing system to automate college canteen operations, avoiding long queues by allowing students to see available items and generate bills.</p>
              <ul className="project-features">
                <li>Real-time Menu Availability</li>
                <li>Digital Billing</li>
                <li>Order Management</li>
              </ul>
              <div className="project-stack">
                <span className="badge">MERN Stack</span>
                <span className="badge">React</span>
                <span className="badge">Node.js</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Achievements & Coding Profiles */}
      <section id="achievements">
        <div className="container">
          <h2 className="section-title">Achievements & Profiles</h2>
          
          <div className="grid-2">
            <div className="card">
              <h3 style={{marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px'}}><Award size={20} color="var(--color-primary)"/> Achievements</h3>
              <div className="timeline">
                <div className="timeline-item" style={{marginBottom: '24px'}}>
                  <div className="timeline-dot"></div>
                  <h4 className="timeline-title">Smart Motion Hackathon</h4>
                  <div className="timeline-subtitle">Top 7 Finish</div>
                </div>
              </div>
              
              <h3 style={{marginBottom: '24px', marginTop: '40px', display: 'flex', alignItems: 'center', gap: '8px'}}><Code2 size={20} color="var(--color-primary)"/> Certifications</h3>
              <div className="timeline">
                <div className="timeline-item" style={{marginBottom: '24px'}}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">2026</div>
                  <h4 className="timeline-title">Design Thinking</h4>
                  <div className="timeline-subtitle">NPTEL</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <h4 className="timeline-title">Problem Solving Through Programming in C</h4>
                  <div className="timeline-subtitle">NPTEL</div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 style={{marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px'}}><Briefcase size={20} color="var(--color-primary)"/> Coding Profiles</h3>
              
              <div style={{marginBottom: '32px'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
                  <h4 style={{fontSize: '1.2rem'}}>LeetCode</h4>
                  <a href="https://leetcode.com/u/Varun_Kaarthik_S/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{padding: '4px 12px', fontSize: '0.8rem'}}>View Profile</a>
                </div>
                <div className="grid-3">
                  <div className="stat-item">
                    <div className="stat-value" style={{fontSize: '1.8rem'}}>115+</div>
                    <div className="stat-label">Solved</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value" style={{fontSize: '1.8rem'}}>1,486</div>
                    <div className="stat-label">Rating</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value" style={{fontSize: '1.8rem'}}>#422K</div>
                    <div className="stat-label">Rank</div>
                  </div>
                </div>
              </div>

              <div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
                  <h4 style={{fontSize: '1.2rem'}}>SkillRack</h4>
                  <a href="https://www.skillrack.com/faces/resume.xhtml?id=514846&key=dded96f4fe101c45890d86bdc41ff1f258f12bae" target="_blank" rel="noreferrer" className="btn btn-outline" style={{padding: '4px 12px', fontSize: '0.8rem'}}>View Profile</a>
                </div>
                <div className="grid-3" style={{gridTemplateColumns: '1fr'}}>
                  <div className="stat-item" style={{textAlign: 'left'}}>
                    <div className="stat-value" style={{fontSize: '1.8rem'}}>1,100+</div>
                    <div className="stat-label">Problems Solved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="card" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
            <h3 style={{marginBottom: '24px', fontSize: '1.8rem'}}>Let's Connect</h3>
            <p style={{color: 'var(--color-text-muted)', marginBottom: '40px'}}>
              Feel free to reach out for opportunities, collaborations, or questions. I am currently available for internships and software engineering roles.
            </p>
            
            <div style={{display: 'flex', flexDirection: 'column', gap: '32px', alignItems: 'center'}}>
              
              <div style={{display: 'flex', gap: '16px', alignItems: 'center', textAlign: 'left', width: '100%', maxWidth: '300px'}}>
                <div style={{backgroundColor: 'rgba(212, 175, 55, 0.1)', padding: '12px', borderRadius: '50%', color: 'var(--color-primary)'}}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{marginBottom: '4px'}}>Email</h4>
                  <a href="mailto:varunkaarthik.s2024csbs@gmail.com" style={{color: 'var(--color-text-muted)'}}>varunkaarthik.s2024csbs@gmail.com</a>
                </div>
              </div>

              <div style={{display: 'flex', gap: '16px', alignItems: 'center', textAlign: 'left', width: '100%', maxWidth: '300px'}}>
                <div style={{backgroundColor: 'rgba(212, 175, 55, 0.1)', padding: '12px', borderRadius: '50%', color: 'var(--color-primary)'}}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{marginBottom: '4px'}}>Phone</h4>
                  <a href="tel:+919876543210" style={{color: 'var(--color-text-muted)'}}>+91 6381977012</a>
                </div>
              </div>
              
              <div style={{display: 'flex', gap: '16px', alignItems: 'center', textAlign: 'left', width: '100%', maxWidth: '300px'}}>
                <div style={{backgroundColor: 'rgba(212, 175, 55, 0.1)', padding: '12px', borderRadius: '50%', color: 'var(--color-primary)'}}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{marginBottom: '4px'}}>Location</h4>
                  <p style={{color: 'var(--color-text-muted)'}}>Tamil Nadu, India</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>© 2026 Varun Kaarthik S. Built with React.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
