import { Cloud, Code2, Cpu, Globe, Layers, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  Globe,
  Cpu,
  Wrench,
  Cloud,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Layers size={15} />
            Capabilities
          </span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Core foundations across electronics, software development, tools, and DevOps workflows.
          </p>
        </div>

        <div className="skills-grid">
          {portfolioData.skillCategories.map((category) => {
            const IconComponent = ICON_MAP[category.icon] || Code2;
            return (
              <div key={category.id} className="glass-card">
                <div className="skill-card-header">
                  <div className="icon-box">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="skill-card-title">{category.title}</h3>
                </div>

                <div className="skill-list">
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="skill-item-top">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}</span>
                      </div>
                      <div className="skill-bar-track" aria-hidden="true">
                        <div
                          className="skill-bar-fill"
                          style={{ width: `${skill.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
