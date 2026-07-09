import React from 'react';
import './About.css';
import profileImg from '../../assets/profile-ishita.jp.jpeg';
import { Award } from 'lucide-react';

const About = () => {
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
              <li className="cert-item">
                <Award size={16} className="cert-icon" />
                <span>Udemy Oracle Database Administrator (11g/12c)</span>
              </li>
              <li className="cert-item">
                <Award size={16} className="cert-icon" />
                <span>FreeCodeCamp Data Analysis with Python</span>
              </li>
              <li className="cert-item">
                <Award size={16} className="cert-icon" />
                <span>Google Developer Student Clubs (GDSC) Competitive Coding</span>
              </li>
              <li className="cert-item">
                <Award size={16} className="cert-icon" />
                <span>Knowledge Consortium of Gujarat (KCG) Life Skills Certification</span>
              </li>
              <li className="cert-item">
                <Award size={16} className="cert-icon" />
                <span>National Creativity Aptitude Test 2023 Qualifier</span>
              </li>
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
    </section>
  );
};

export default About;
