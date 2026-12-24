import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Briefcase size={15} />
            Industry Exposure
          </span>
          <h2 className="section-title">Internship Experience</h2>
          <p className="section-subtitle">
            Hands-on training in cloud infrastructure, Linux administration, containerization, and CI/CD.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {portfolioData.experience.map((exp) => (
            <div key={`${exp.company}-${exp.role}`} className="glass-card experience-card">
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                </div>

                <div className="exp-meta">
                  <span className="exp-badge">
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                  <span className="exp-badge">
                    <Calendar size={14} />
                    {exp.duration}
                  </span>
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>
                {exp.summary}
              </p>

              <div>
                <p className="project-features-title" style={{ marginBottom: '12px' }}>
                  Technologies &amp; Practical Learning
                </p>
                <div className="exp-learnings-grid">
                  {exp.learnings.map((item) => (
                    <div key={item} className="exp-learning-item">
                      <CheckCircle2 size={15} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
