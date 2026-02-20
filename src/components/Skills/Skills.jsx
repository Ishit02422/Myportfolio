import React from 'react';
import './Skills.css';

const Skills = () => {
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'JavaScript', 'CSS3/Sass', 'Tailwind'],
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Firebase'],
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      category: 'Tools',
      items: ['Git', 'Docker', 'Vite', 'Figma', 'Postman'],
      image: 'https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title reveal">My Expertise</h2>

        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className="skill-card reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="skill-card-img">
                <img src={skillGroup.image} alt={skillGroup.category} />
              </div>
              <div className="skill-card-content">
                <h3>{skillGroup.category}</h3>
                <div className="skill-items">
                  {skillGroup.items.map((item, i) => (
                    <span key={i} className="skill-tag">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
