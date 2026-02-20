import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const mailtoLink = `mailto:22bmiit022@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)}`;
        window.location.href = mailtoLink;
        setSent(true);
        setTimeout(() => setSent(false), 4000);
    };

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <div className="contact-box reveal">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="contact-text">
                        I'm currently looking for new opportunities. Whether you have a question
                        or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="contact-grid">
                        <div className="contact-info reveal-left">
                            <div className="contact-detail">
                                <span>📧</span>
                                <a href="mailto:22bmiit022@gmail.com">22bmiit022@gmail.com</a>
                            </div>
                            <div className="social-links">
                                <a
                                    href="https://www.linkedin.com/in/ishita-patel-b4509024a?"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    referrerPolicy="no-referrer"
                                    className="social-btn"
                                >
                                    🔗 LinkedIn
                                </a>
                                <a
                                    href="https://github.com/Ishit02422"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-btn"
                                >
                                    🐙 GitHub
                                </a>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="contact-form reveal-right">
                            <div className="form-group">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Your Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                />
                            </div>
                            <div className="form-group">
                                <textarea
                                    name="message"
                                    placeholder="Your Message"
                                    rows="5"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                />
                            </div>
                            <button type="submit" className="btn-primary form-submit">
                                {sent ? '✅ Message Sent!' : 'Send Message →'}
                            </button>
                        </form>
                    </div>

                    <footer className="footer">
                        <p>© 2026 Developed with ❤️ by Ishita</p>
                    </footer>
                </div>
            </div>
        </section>
    );
};

export default Contact;
