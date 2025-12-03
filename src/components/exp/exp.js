import React from 'react';
import { Element } from 'react-scroll';
import './exp.css';

const Exp = () => {

  const experienceData = [
    {
      id: 1,
      role: "Technical Head",
      org: "Computer Science Student’s Association, GCOE Nagpur",
      date: "Aug '25 - Present",
      points: [
        "Leading the technical initiatives within the student community.",
        "Organizing workshops, mentoring peers, and managing web-based projects."
      ]
    },
    {
      id: 2,
      role: "Team Lead",
      org: "E-Yantra, GCOE Nagpur",
      date: "Aug '25 - Present",
      points: [
        "Coordinating team activities and contributing to robotics and AI-based projects.",
        "Enhancing Leadership and collaborative problem-solving skills."
      ]
    }
  ];

  const certData = [
    {
      id: 1,
      name: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
      issuer: "Oracle",
      type: "AI & Cloud"
    },
    {
      id: 2,
      name: "Tata - GenAI Powered Data Analytics Job Simulation",
      issuer: "Forage",
      type: "Data Analytics"
    }
  ];

  return (
    <Element name="exp">
      <section id="exp" className="exp-section">
        {/* Background Ambience */}
        <div className="exp-bg-glow"></div>

        <div className="exp-container">

          {/* --- EXPERIENCE SECTION --- */}
          <h2 className="section-header">
            Experiences <span className="highlight-text">..</span>
          </h2>

          <div className="timeline">
            {experienceData.map((item) => (
              <div key={item.id} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-date">{item.date}</div>
                  <h3 className="role-title">{item.role}</h3>
                  <h4 className="org-title">{item.org}</h4>
                  <ul className="role-points">
                    {item.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* --- CERTIFICATIONS SECTION --- */}
          <h2 className="section-header cert-header">
            Certifications <span className="highlight-text">.</span>
          </h2>

          <div className="cert-grid">
            {certData.map((cert) => (
              <div key={cert.id} className="cert-card">
                <div className="cert-icon-box">
                  <div className="cert-icon"></div> {/* CSS shape */}
                </div>
                <div className="cert-details">
                  <span className="cert-type">{cert.type}</span>
                  <h3>{cert.name}</h3>
                  <p>Issued by: {cert.issuer}</p>
                </div>
                <div className="hologram-shine"></div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </Element>
  );
};

export default Exp;