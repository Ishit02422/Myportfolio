import React, { useState } from 'react';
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
                <li key={index} className="cert-item" onClick={() => setSelectedCert(cert)}>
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

      {selectedCert && (
        <div className="cert-modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedCert(null)}>&times;</button>
            <h3 className="cert-modal-title">{selectedCert.title}</h3>
            <div className="cert-modal-img-wrapper">
              <img src={selectedCert.img} alt={selectedCert.title} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
