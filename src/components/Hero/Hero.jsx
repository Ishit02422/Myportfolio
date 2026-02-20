import React from 'react';
import './Hero.css';

const Hero = ({ onContactClick }) => {
    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
                <div className="hero-glow"></div>
            </div>

            <div className="container hero-content reveal-scale">
                <h4 className="hero-subtitle reveal">Hi, my name is</h4>
                <h1 className="hero-title reveal" style={{ transitionDelay: '0.1s' }}>
                    Ishita <span>Patel.</span>
                </h1>
                <h2 className="hero-tagline reveal" style={{ transitionDelay: '0.2s' }}>
                    I build <span>software</span> for the future.
                </h2>
                <p className="hero-description reveal" style={{ transitionDelay: '0.3s' }}>
                    I'm a computer science student specialized in building exceptional
                    digital experiences. Currently, I'm focused on Full-Stack engineering
                    and integrated AI solutions.
                </p>

                <div className="hero-btns reveal" style={{ transitionDelay: '0.4s' }}>
                    <a href="#projects" className="btn-primary">View Projects</a>
                    <a href="/ishita022%20resume2026%20final1.pdf" download="Ishita_Resume.pdf" className="btn-glass">
                        Download CV
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
