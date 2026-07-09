import React, { useEffect, useState } from 'react';
import './GitHub.css';
import summarizerImg from '../../assets/summarizer.png';

const FALLBACK_IMAGES = [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80', // code editor
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80', // laptop screen
    'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&q=80', // coding
    'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&q=80', // coding desk
    'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=600&q=80', // developers workspace
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&q=80'  // tech layout
];

const getFallbackImage = (repoId) => {
    const index = repoId ? (Number(repoId) % FALLBACK_IMAGES.length) : 0;
    return FALLBACK_IMAGES[index];
};

const REPO_LIST = [
    'Ishit02422/SmartNoter-AI-based-Text-audio-video-summarazation-with-automated-quiz-genration',
    'Ishit02422/AI-Based-resume-screening-system',
    'Ishit02422/Ambulance-service-management-ASMS-',
    'Ishit02422/full-stack-p1',
    'Ishit02422/iosproject',
    'Ishit02422/fspractical2',
    'Ishit02422/fspractical4',
    'Ishit02422/fullstackpractical3',
    'Ishit02422/c-firstsem',
    'TRUMPiler/Community-management-system'
];

// Mapping descriptions, images, tech, and modal info by repository name (case-insensitive)
const REPO_DATA = {
    'smartnoter-ai-based-text-audio-video-summarazation-with-automated-quiz-genration': {
        title: 'SmartNoter AI Summarizer & Quiz Generator',
        desc: 'Advanced AI platform for text, audio, and video summarization and automated quiz generation.',
        fullDesc: 'A multimodal AI-powered application that accepts documents, audio files, and YouTube video URLs. It transcribes audio using Whisper, summarizes the content using Gemini, and generates interactive quizzes to test the user\'s understanding.',
        img: summarizerImg,
        tech: ['React', 'Node.js', 'Gemini API', 'Whisper', 'MongoDB']
    },
    'ai-based-resume-screening-system': {
        title: 'AI Based Resume Screening System',
        desc: 'A comprehensive AI-powered system that automates the resume screening process using NLP.',
        fullDesc: 'Build a comprehensive AI-powered system that automates the resume screening process. The system uses Natural Language Processing to extract key skills, experience, and qualifications from resumes, then ranks candidates based on job description matching. Features include role-based access for recruiters and candidates, real-time ranking, and detailed analytics dashboard.',
        img: 'https://images.pexels.com/photos/5989933/pexels-photo-5989933.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['React', 'Python', 'AI/ML', 'NLP']
    },
    'ambulance-service-management-asms-': {
        title: 'Ambulance Service Management System',
        desc: 'Real-time emergency ambulance management platform with driver and admin dashboards.',
        fullDesc: 'Developed a real-time emergency ambulance management platform that allows users to request ambulances, track their location, and manage hospital logistics. The system includes driver and admin dashboards, live status updates, and an emergency contact system.',
        img: 'https://images.pexels.com/photos/7585025/pexels-photo-7585025.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['React', 'Node.js', 'Express', 'MongoDB']
    },
    'full-stack-p1': {
        title: 'Full Stack Web Architecture',
        desc: 'An enterprise-grade full-stack application showcasing modern web development patterns.',
        fullDesc: 'A robust full-stack implementation utilizing React for the frontend and Node.js/Express for the backend. This project demonstrates complex state management, secure authentication flows, and efficient database interaction strategies suitable for production environments.',
        img: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['JavaScript', 'HTML', 'CSS', 'Node.js']
    },
    'iosproject': {
        title: 'Professional iOS project',
        desc: 'Professional iOS application development showcasing Swift and UI/UX principles.',
        fullDesc: 'A collection of native iOS applications built with Swift and SwiftUI. Focuses on core mobile principles including reactive UI, local data persistence, and high-performance network requests, all while maintaining Apple\'s Human Interface Guidelines.',
        img: 'https://images.pexels.com/photos/4065876/pexels-photo-4065876.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['Swift', 'SwiftUI', 'Xcode', 'iOS Native']
    },
    'fspractical2': {
        title: 'Interactive UI Practical',
        desc: 'Full-stack development practical focusing on responsive UI and interactive elements.',
        fullDesc: 'A targeted practical project exploring complex CSS layouts, responsive design patterns, and interactive JavaScript elements. Designed to showcase a deep understanding of frontend aesthetics and user experience optimization.',
        img: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['HTML', 'CSS', 'JavaScript', 'SQL']
    },
    'fspractical4': {
        title: 'Secure API Implementation',
        desc: 'Full-stack practical implementation focusing on secure API development.',
        fullDesc: 'Focuses on the backend architecture of a full-stack application. Implements JWT-based authentication, password hashing, and secure RESTful endpoints to ensure data integrity and user privacy in a scalable environment.',
        img: 'https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['Node.js', 'Express', 'JWT', 'SQL']
    },
    'fullstackpractical3': {
        title: 'Advanced Database Patterns',
        desc: 'Advanced full-stack logic and database management patterns.',
        fullDesc: 'An exploration of relational database management using PostgreSQL and Sequelize ORM. Features complex query construction, data validation schemas, and automated migration flows to maintain database consistency across different environments.',
        img: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['PostgreSQL', 'Sequelize', 'Express']
    },
    'c-firstsem': {
        title: 'Computational Logic in C',
        desc: 'Foundational programming concepts and algorithms implemented in C.',
        fullDesc: 'A deep dive into low-level programming and computational logic. Implements classic data structures and sorting algorithms in C, focusing on memory management, pointer arithmetic, and algorithmic efficiency.',
        img: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['C Programming', 'Algorithms', 'Data Structures']
    },
    'community-management-system': {
        title: 'Community Management System',
        desc: 'A comprehensive system for managing local community interactions and resources.',
        fullDesc: 'Built a local community management portal to help neighborhoods coordinate events, track complaints, and manage shared resources. Includes a notice board, event calendar, resident directory, and admin panel for community leaders.',
        img: 'https://images.pexels.com/photos/5439427/pexels-photo-5439427.jpeg?auto=compress&cs=tinysrgb&w=600',
        tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS']
    },
    'myportfolio': {
        title: 'Personal Portfolio Website',
        desc: 'A premium, modern, and interactive portfolio website showcasing projects and skills.',
        fullDesc: 'A personal developer portfolio built with React and Vite. It features a fully responsive design, custom CSS animations, GitHub API integration, dynamic project display, and elegant modern styling.',
        img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1000&q=80',
        tech: ['React', 'Vite', 'HTML5', 'CSS3', 'JavaScript']
    }
};

const GitHub = () => {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRepo, setSelectedRepo] = useState(null);

    useEffect(() => {
        const fetchRepos = async () => {
            try {
                // Fetch all public repos for the main user
                const userRes = await fetch(`https://api.github.com/users/Ishit02422/repos?per_page=100&sort=updated`);
                const userRepos = await userRes.json();

                // Explicitly fetch the specific multi-org/group repo
                const extraRes = await fetch(`https://api.github.com/repos/TRUMPiler/Community-management-system`);
                const extraRepo = await extraRes.json();

                let allRepos = Array.isArray(userRepos) ? userRepos : [];
                if (extraRepo.id) allRepos.push(extraRepo);

                // Sort by stars and updates for a professional look
                allRepos.sort((a, b) => (b.stargazers_count + b.forks_count) - (a.stargazers_count + a.forks_count));

                setRepos(allRepos);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching repos:", error);
                setLoading(false);
            }
        };

        fetchRepos();
    }, []);

    return (
        <section id="github" className="github-section section">
            <div className="container">
                <div className="github-header reveal">
                    <h2 className="section-title">GitHub Activity</h2>
                    <p className="github-subtitle">Explore my open-source world</p>
                </div>

                {loading ? (
                    <div className="github-loading">Loading repositories...</div>
                ) : (
                    <div className="github-grid">
                        {repos.map((repo, i) => {
                            const repoInfo = REPO_DATA[repo.name.toLowerCase()] || {};
                            const displayTitle = repo.name;

                            return (
                                <div
                                    key={repo.id}
                                    className="github-card reveal"
                                    style={{ transitionDelay: `${i * 0.08}s` }}
                                    onClick={() => setSelectedRepo({ ...repo, ...repoInfo })}
                                >
                                    <div className="github-card-img">
                                        <img
                                            src={repoInfo.img || getFallbackImage(repo.id)}
                                            alt={displayTitle}
                                        />
                                        <div className="github-card-overlay">
                                            <span className="btn-primary">View Details</span>
                                        </div>
                                    </div>
                                    <div className="github-card-content">
                                        <h3>{displayTitle}</h3>
                                        <p>{repoInfo.desc || repo.description || 'Professional software development project.'}</p>

                                        <div className="github-tech">
                                            {(repoInfo.tech || [repo.language || 'Code']).map((t, index) => (
                                                <span key={index}>{t}</span>
                                            ))}
                                        </div>

                                        <div className="github-meta">
                                            <span>⭐ {repo.stargazers_count}</span>
                                            <span>🍴 {repo.forks_count}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="github-link-wrap reveal">
                    <a
                        href={`https://github.com/Ishit02422`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass"
                    >
                        View All on GitHub →
                    </a>
                </div>
            </div>

            {/* GitHub Modal - Matches Projects Modal */}
            {selectedRepo && (
                <div className="modal-overlay" onClick={() => setSelectedRepo(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedRepo(null)}>✕</button>
                        <img
                            src={selectedRepo.img || getFallbackImage(selectedRepo.id)}
                            alt={selectedRepo.title || selectedRepo.name}
                            className="modal-image"
                        />
                        <div className="modal-body">
                            <h2>{selectedRepo.name}</h2>
                            <p>{selectedRepo.fullDesc || selectedRepo.description || 'Professional software development project showcasing modern engineering principles.'}</p>
                            <div className="github-tech modal-tech">
                                {(selectedRepo.tech || [selectedRepo.language || 'Code']).map((t, i) => (
                                    <span key={i}>{t}</span>
                                ))}
                            </div>
                            <div className="github-meta modal-meta">
                                <span>⭐ {selectedRepo.stargazers_count} Stars</span>
                                <span>🍴 {selectedRepo.forks_count} Forks</span>
                            </div>
                            <a
                                href={selectedRepo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                                style={{ marginTop: '1.5rem', display: 'inline-block' }}
                            >
                                View on GitHub →
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default GitHub;
