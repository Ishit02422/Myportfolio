import React from 'react';
import './Projects.css';
import summarizerImg from '../../assets/summarizer.png';

const staticProjects = [
    {
        title: 'AI Multimodal Summarizer & Quiz Generator',
        description: 'An advanced AI platform that summarizes text, video, and audio content and automatically generates interactive quizzes.',
        fullDescription: 'Developed a comprehensive multimodal AI platform that processes diverse content formats including text documents, audio recordings, and YouTube videos. Using Gemini LLM pipelines, it extracts key insights, generates structured summaries, and automatically creates interactive quiz questions to assess and reinforce comprehension.',
        tech: ['React', 'Node.js', 'Express', 'Python', 'Gemini API', 'Whisper API', 'MongoDB'],
        image: summarizerImg,
        github: 'https://github.com/Ishit02422/SmartNoter-AI-based-Text-audio-video-summarazation-with-automated-quiz-genration',
        live: 'https://smartnoter-frontend.onrender.com'
    },
    {
        title: 'AI Based Resume Screening System',
        description: 'Built a full-stack system using AI/ML to parse and rank candidate resumes.',
        fullDescription: 'A comprehensive AI-powered system that automates the resume screening process. It uses Natural Language Processing (NLP) to extract key skills and rank candidates against job descriptions in real-time.',
        tech: ['React', 'Python', 'AI/ML', 'Node.js', 'MongoDB'],
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1000&q=80',
        github: 'https://github.com/Ishit02422/AI-Based-resume-screening-system',
        live: 'https://ai-based-resume-screening-system-2.onrender.com'
    },
    {
        title: 'Ambulance-service-management-ASMS-',
        description: 'A comprehensive platform for managing emergency requests and hospital logistics.',
        fullDescription: 'Developed a real-time platform that allows users to request ambulances and track locations. Includes driver/admin dashboards, live status updates, and emergency contact integration.',
        tech: ['JavaScript', 'React', 'Express', 'MongoDB', 'Google Maps API'],
        image: 'https://images.pexels.com/photos/7585025/pexels-photo-7585025.jpeg?auto=compress&cs=tinysrgb&w=800',
        github: 'https://github.com/Ishit02422/Ambulance-service-management-ASMS-',
        live: 'https://ambulance-frontend-ivtb.onrender.com'
    },
    {
        title: 'Uma Foundation',
        description: 'A modern web platform built to support and manage foundation activities and community outreach.',
        fullDescription: 'Developed a full-featured web platform for Uma Foundation to streamline their organizational operations. The platform enables efficient management of foundation activities, member coordination, and community outreach programs with a clean and responsive interface.',
        tech: ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS'],
        image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1000&q=80',
        github: 'https://github.com/Ishit02422/UMA-FOUNDATION',
        live: 'https://uma-foundation.onrender.com'
    },

];


const Projects = () => {
    return (
        <section id="projects" className="projects section">
            <div className="container">
                <div className="projects-header reveal">
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="projects-subtitle">Flagship works showcasing core development expertise</p>
                </div>

                <div className="projects-grid">
                    {staticProjects.map((project, index) => {
                        const primaryLink = project.live || project.github;
                        return (
                            <div
                                key={index}
                                className="project-card reveal"
                                style={{ transitionDelay: `${index * 0.1}s` }}
                                onClick={() => window.open(primaryLink, '_blank', 'noopener,noreferrer')}
                            >
                                <div className="project-image">
                                    <img src={project.image} alt={project.title} />
                                    <div className="project-overlay" onClick={(e) => e.stopPropagation()}>
                                        {project.live ? (
                                            <>
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-details live-btn"
                                                >
                                                    Live Demo ↗
                                                </a>
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-details github-btn secondary"
                                                >
                                                    GitHub ↗
                                                </a>
                                            </>
                                        ) : (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-details github-btn"
                                            >
                                                View Code ↗
                                            </a>
                                        )}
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
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
