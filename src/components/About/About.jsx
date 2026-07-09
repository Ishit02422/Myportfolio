import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import './About.css';
import profileImg from '../../assets/profile-ishita.jp.jpeg';
import { Award } from 'lucide-react';

const About = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certs = [
    {
      title: 'Udemy Oracle Database Administrator (11g/12c)',
      img: '/cert_oracle.png'
    },
    {
      title: 'FreeCodeCamp Data Analysis with Python',
      img: '/cert_python.png'
    },
    {
      title: 'Google Developer Student Clubs (GDSC) Competitive Coding',
      img: '/cert_gdsc.png'
    },
    {
      title: 'Knowledge Consortium of Gujarat (KCG) Life Skills Certification',
      img: '/cert_kcg.jpg'
    },
    {
      title: 'National Creativity Aptitude Test 2023 Qualifier',
      img: '/cert_ncat.png'
    }
  ];

  return (
    <section id="about" className="about section">
      <div className="container grid-2">
        <div className="about-img reveal-left">
          <div className="img-wrapper">
            <div className="img-glow"></div>
            <img src={profileImg} alt="Ishita Patel" className="profile-img" />
          </div>
        </div>

        <div className="about-content">
          <h2 className="section-title reveal-right">About Me</h2>
          <p className="reveal">
            Hello! I'm <strong>Ishita Patel</strong>, a passionate and motivated Full Stack Developer currently pursuing my <strong>Master of Science in Information Technology (M.Sc. IT)</strong> at BMIIT, Uka Tarsadia University (2025–2027), where I also completed my B.Sc. IT (2022–2025).
          </p>
          <p className="reveal" style={{ transitionDelay: '0.1s' }}>
            I specialize in building robust full-stack web applications and integrated AI/ML systems. With a solid foundation in programming, databases, and software design patterns, I enjoy translating complex real-world requirements into clean, scalable, and user-centric digital solutions.
          </p>
          <p className="reveal" style={{ transitionDelay: '0.15s' }}>
            Beyond academic projects, I am actively honing my skills through competitive coding and technical certifications.
          </p>

          <div className="about-certifications reveal" style={{ transitionDelay: '0.2s' }}>
            <h3>Certifications & Achievements</h3>
            <ul className="cert-list">
              {certs.map((cert, index) => (
                <li key={index} className="cert-item" onClick={() => { console.log('Clicked cert:', cert); setSelectedCert(cert); }}>
                  <Award size={16} className="cert-icon" />
                  <span>{cert.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-stats reveal" style={{ transitionDelay: '0.25s' }}>
            <div className="stat-card">
              <h3>M.Sc. IT</h3>
              <p>Education</p>
            </div>
            <div className="stat-card">
              <h3>10+</h3>
              <p>GitHub Repos</p>
            </div>
            <div className="stat-card">
              <h3>Oracle</h3>
              <p>Certified DBA</p>
            </div>
          </div>
        </div>
      </div>

      {selectedCert && createPortal(
        <div className="modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="modal-content" style={{ maxWidth: '650px', background: '#020617' }} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCert(null)}>✕</button>
            <div className="modal-body" style={{ padding: '2rem 2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', textAlign: 'center', color: 'var(--foreground)' }}>
                {selectedCert.title}
              </h2>
              <div style={{ width: '100%', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
                <img 
                  src={selectedCert.img} 
                  alt={selectedCert.title} 
                  style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain', maxHeight: '65vh' }} 
                />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default About;
