import React from 'react';
import { Element } from 'react-scroll';
import './project.css'; // Make sure this matches your actual CSS filename

const Project = () => {
  
  // FIX: We assign this data to a variable named 'projectData'
  // We do NOT use 'return' here.
  const projectData = [
    {
      id: 1,
      title: "Neon Nexus",
      description: "A futuristic dashboard tracking real-time crypto data with high-speed websocket connections.",
      tech: ["React", "Three.js", "Node"],
      link: "#"
    },
    {
      id: 2,
      title: "Void Chat",
      description: "End-to-end encrypted messaging app featuring self-destructing messages and dark mode UI.",
      tech: ["Socket.io", "Express", "MongoDB"],
      link: "#"
    },
    {
      id: 3,
      title: "Aero Vision",
      description: "AI-powered drone navigation system capable of identifying obstacles in low-light environments.",
      tech: ["Python", "TensorFlow", "OpenCV"],
      link: "#"
    },
    {
      id: 4,
      title: "Cyber Portfolio",
      description: "The current website you are viewing, built for maximum performance and visual impact.",
      tech: ["React", "CSS3", "Framer"],
      link: "#"
    }
  ];

  // FIX: Now we have the RETURN statement which outputs the HTML
  return (
    <Element name="project">
      <section id="project" className="projects-section">
        {/* Background 3D Elements */}
        <div className="background-elements">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="grid-overlay"></div>
        </div>

        <div className="content-container">
          <h2 className="section-title">
            Selected <span className="highlight">Works</span>
          </h2>
          
          <div className="projects-grid">
            {/* Now 'projectData' exists, so this map function will work */}
            {projectData.map((project) => (
              <div key={project.id} className="project-card">
                <div className="card-inner">
                  <div className="card-front">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tech-stack">
                      {project.tech.map((t, i) => (
                        <span key={i} className="tech-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                  {/* Visual accent for the card */}
                  <div className="card-glow"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Element>
  );
};

export default Project;