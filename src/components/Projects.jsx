import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={15} />
            Selected Work
          </span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Practical applications built across full-stack web development, asset compliance, and cloud deployment.
          </p>
        </div>

        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <article key={project.id} className="glass-card project-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="project-top">
                  <h3 className="project-title">{project.title}</h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-github-icon"
                    aria-label={`View ${project.title} on GitHub`}
                    title="View on GitHub"
                  >
                    <Github size={18} />
                  </a>
                </div>

                <p className="project-desc">{project.description}</p>

                <div>
                  <p className="project-features-title">Key Features</p>
                  <ul className="project-features">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>
                        <span className="feature-dot" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="tech-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ marginTop: '16px' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                    style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', fontSize: '0.88rem' }}
                  >
                    <Github size={15} />
                    <span>View Repository</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
