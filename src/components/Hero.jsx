import { ArrowDownRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { hero } = portfolioData;

  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-ribbon-1" />
        <div className="hero-ribbon-2" />
        <svg
          className="hero-silk-svg"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="silkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#cdb8f6" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#b79ced" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d="M-120,160 C240,340 420,90 780,310 C1080,490 1240,680 1560,760"
            stroke="url(#silkGrad)"
            strokeWidth="2"
          />
          <path
            d="M-160,240 C200,420 460,180 820,400 C1120,580 1260,740 1560,840"
            stroke="url(#silkGrad)"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="container hero-content animate-fade-up">
        <div className="hero-pill">
          <span className="hero-pill-dot" />
          <span>{hero.badge}</span>
        </div>

        <p className="hero-greeting">{hero.greeting}</p>
        <h1 className="hero-title">{hero.name}</h1>
        <p className="hero-tagline">{hero.tagline}</p>
        <p className="hero-summary">{hero.summary}</p>

        <div className="hero-buttons">
          <a href={hero.primaryCta.href} className="btn-primary">
            <span>{hero.primaryCta.label}</span>
            <ArrowDownRight size={17} />
          </a>
          <a href={hero.secondaryCta.href} className="btn-secondary">
            <Mail size={16} />
            <span>{hero.secondaryCta.label}</span>
          </a>
        </div>
      </div>

      <a href="#projects" className="hero-scroll-indicator" aria-label="Scroll down to see projects">
        <span className="scroll-line" />
        <span>Scroll down</span>
        <span className="mouse-icon">
          <span className="mouse-wheel" />
        </span>
        <span>to see projects</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}
