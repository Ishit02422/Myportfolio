import React from 'react';
import './About.css';
import profileImg from '../../assets/profile-ishita.jp.jpeg';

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
            Hello! I'm <strong>Ishita Patel</strong>, a computer science student with a deep interest in software engineering
            and modern web technologies. I enjoy turning complex problems into simple, beautiful,
            and intuitive designs.
          </p>
          <p className="reveal" style={{ transitionDelay: '0.1s' }}>
            Currently, I'm focusing on Full-Stack development and AI/ML. I have worked on
            platforms ranging from CMS to AI-driven screening tools, always aiming for
            high-quality code and user-centric solutions.
          </p>

          <div className="about-stats reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="stat-card">
              <h3>4+</h3>
              <p>Key Projects</p>
            </div>
            <div className="stat-card">
              <h3>9+</h3>
              <p>GitHub Repos</p>
            </div>
            <div className="stat-card">
              <h3>CS</h3>
              <p>Undergrad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
