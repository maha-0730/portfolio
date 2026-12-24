import { Award, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Award size={15} />
            Credentials
          </span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Verified technical training in Linux systems and power electronics.
          </p>
        </div>

        <div className="cert-grid">
          {portfolioData.certifications.map((cert) => (
            <div key={cert.title} className="glass-card cert-card">
              <div className="icon-box">
                <Award size={20} />
              </div>
              <div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <span className="cert-date">
                  <Calendar size={13} />
                  {cert.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
