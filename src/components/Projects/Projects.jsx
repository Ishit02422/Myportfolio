import React, { useState, useEffect } from 'react';
import './Projects.css';

const staticProjects = [
    {
        title: 'AI Based Resume Screening System',
        description: 'Built a full-stack system using AI/ML to parse and rank candidate resumes.',
        fullDescription: 'A comprehensive AI-powered system that automates the resume screening process. It uses Natural Language Processing (NLP) to extract key skills and rank candidates against job descriptions in real-time.',
        tech: ['React', 'Python', 'AI/ML', 'Node.js', 'MongoDB'],
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1000&q=80',
        link: 'https://github.com/Ishit02422'
    },
    {
        title: 'Ambulance Service Management System',
        description: 'A comprehensive platform for managing emergency requests and hospital logistics.',
        fullDescription: 'Developed a real-time platform that allows users to request ambulances and track locations. Includes driver/admin dashboards, live status updates, and emergency contact integration.',
        tech: ['JavaScript', 'React', 'Express', 'MongoDB', 'Google Maps API'],
        image: 'https://images.pexels.com/photos/7585025/pexels-photo-7585025.jpeg?auto=compress&cs=tinysrgb&w=800',
        link: 'https://github.com/Ishit02422'
    },
    {
        title: 'Campus Recruitment System',
        description: 'An enterprise-grade system built with ASP.NET Core MVC for streamlined hiring.',
        fullDescription: 'Designed an end-to-end portal for colleges and companies to manage recruitment. Features role-based access, student registrations, job postings, and automated interview scheduling.',
        tech: ['ASP.NET Core', 'MVC', 'SQL Server', 'C#', 'Bootstrap'],
        image: 'https://images.pexels.com/photos/5439427/pexels-photo-5439427.jpeg?auto=compress&cs=tinysrgb&w=800',
        link: 'https://github.com/Ishit02422'
    },
    {
        title: 'Community Management System',
        description: 'A platform designed for efficient local community coordination and management.',
        fullDescription: 'Built a portal to help neighborhoods coordinate events, track complaints, and manage shared resources. Includes dynamic notice boards and a resident directory.',
        tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1000&q=80',
        link: 'https://github.com/Ishit02422'
    }
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="projects section">
            <div className="container">
                <div className="projects-header reveal">
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="projects-subtitle">Flagship works showcasing core development expertise</p>
                </div>

                <div className="projects-grid">
                    {staticProjects.map((project, index) => (
                        <div
                            key={index}
                            className="project-card reveal"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                            onClick={() => setSelectedProject(project)}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <span className="btn-details">Full Preview →</span>
                                </div>
                            </div>
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((t, i) => (
                                        <span key={i}>{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Premium Unified Modal */}
            {selectedProject && (
                <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedProject(null)}>✕</button>
                        <div className="modal-image-wrap">
                            <img src={selectedProject.image} alt={selectedProject.title} />
                            <div className="modal-image-overlay"></div>
                        </div>
                        <div className="modal-body">
                            <h2>{selectedProject.title}</h2>
                            <p className="modal-description">{selectedProject.fullDescription}</p>

                            <div className="modal-tech">
                                {selectedProject.tech.map((t, i) => (
                                    <span key={i} className="tech-pill">{t}</span>
                                ))}
                            </div>

                            <div className="modal-actions">
                                <a
                                    href={selectedProject.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary"
                                >
                                    View Repository →
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Projects;
