import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import GitHub from './components/GitHub/GitHub'
import SocialLinks from './components/SocialLinks/SocialLinks'
import useScrollReveal from './hooks/useScrollReveal'

function App() {
    useScrollReveal();
    const [isSocialOpen, setIsSocialOpen] = useState(false);

    const toggleSocial = () => setIsSocialOpen(!isSocialOpen);

    return (
        <div className="app">
            <SocialLinks isOpen={isSocialOpen} onClose={() => setIsSocialOpen(false)} />
            <Navbar onContactClick={toggleSocial} />
            <main>
                <Hero onContactClick={toggleSocial} />
                <About />
                <Skills />
                <Projects />
                <GitHub />
            </main>
        </div>
    )
}

export default App
