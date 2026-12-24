import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { contact, profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="glass-card contact-card">
          <span className="section-eyebrow">
            <Send size={15} />
            Get In Touch
          </span>
          <h2 className="section-title">{contact.title}</h2>
          <p className="contact-desc">{contact.description}</p>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <Mail size={17} />
              <span>Email Me</span>
            </a>

            <button type="button" onClick={handleCopyEmail} className="btn-secondary">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Email Copied' : profile.email}</span>
            </button>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
            )}
          </div>

          <div className="contact-meta">
            <span className="contact-meta-item">
              <MapPin size={15} />
              {profile.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
