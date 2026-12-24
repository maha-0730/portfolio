import { Film, Palette, PenTool, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CREATIVE_ICONS = {
  Palette,
  PenTool,
  Film,
};

export default function CreativeInterests() {
  const { creativeInterests } = portfolioData;

  return (
    <section id="beyond-tech" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Sparkles size={15} />
            Creative Side
          </span>
          <h2 className="section-title">{creativeInterests.title}</h2>
          <p className="section-subtitle">{creativeInterests.subtitle}</p>
        </div>

        <div className="creative-grid">
          {creativeInterests.items.map((item) => {
            const IconComponent = CREATIVE_ICONS[item.icon] || Palette;
            return (
              <div key={item.title} className="glass-card creative-card">
                <div className="icon-box">
                  <IconComponent size={20} />
                </div>
                <h3 className="creative-title">{item.title}</h3>
                <p className="creative-desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
