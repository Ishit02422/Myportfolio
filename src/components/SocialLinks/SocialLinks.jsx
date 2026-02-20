import React from 'react';
import './SocialLinks.css';

const SocialLinks = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="social-overlay" onClick={onClose}>
            <div className="social-pill-menu" onClick={(e) => e.stopPropagation()}>
                <a href="mailto:22bmiit022@gmail.com" className="social-item-link">Gmail</a>
                <a href="https://github.com/Ishit02422" target="_blank" rel="noopener noreferrer" className="social-item-link">GitHub</a>
                <a href="https://www.linkedin.com/in/ishita-patel-b4509024a/" target="_blank" rel="noopener noreferrer" className="social-item-link">LinkedIn</a>
            </div>
            <p className="social-hint">Click outside to close</p>
        </div>
    );
};

export default SocialLinks;
