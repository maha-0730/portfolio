import { GraduationCap, MapPin, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about, profile } = portfolioData;

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <User size={15} />
            Profile &amp; Background
          </span>
          <h2 className="section-title">{about.title}</h2>
          <p className="section-subtitle">{about.subtitle}</p>
        </div>

        <div className="about-grid">
          <div className="glass-card about-paragraphs">
            {about.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="glass-card education-card">
            <div className="edu-header">
              <div className="icon-box">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="edu-title">Education</h3>
                <span className="contact-meta-item" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  <MapPin size={13} />
                  {profile.location}
                </span>
              </div>
            </div>

            <div>
              <p className="edu-degree">{profile.education.degree}</p>
              <p className="edu-college">{profile.education.college}</p>
            </div>

            <div className="edu-meta-grid">
              <div className="edu-meta-item">
                <span className="edu-meta-label">Expected Graduation</span>
                <span className="edu-meta-value">{profile.education.expectedGraduation}</span>
              </div>
              <div className="edu-meta-item">
                <span className="edu-meta-label">CGPA</span>
                <span className="edu-meta-value">{profile.education.cgpa}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
