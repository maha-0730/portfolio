/**
 * Editable Portfolio Data for Maha Dharsinee A B
 * Update any field below to customize the website content.
 */

export const portfolioData = {
  profile: {
    name: 'Maha Dharsinee A B',
    brandName: 'Maha Dharsinee',
    role: 'Electronics and Communication Engineering Student',
    location: 'Chennai, Tamil Nadu, India',
    email: 'mahadharshinee303@gmail.com',
    github: 'https://github.com/maha-0730',
    // Add your LinkedIn profile URL below when ready (e.g., 'https://www.linkedin.com/in/your-handle')
    linkedin: '',
    education: {
      degree: 'B.Tech – Electronics and Communication Engineering',
      college: 'B.S. Abdur Rahman Crescent Institute of Science and Technology',
      expectedGraduation: '2028',
      cgpa: '8.0/10 (Semester 3)',
    },
  },

  hero: {
    badge: 'ECE Student & Technology Enthusiast',
    greeting: "Hello, I'm",
    name: 'Maha Dharsinee A B',
    tagline:
      'Electronics & Communication Engineering Student | Aspiring Engineer | Technology Enthusiast',
    summary:
      'I am an enthusiastic ECE student interested in electronics, programming, networking, software development, and DevOps. I enjoy exploring new technologies, developing practical projects, and continuously improving my technical skills.',
    primaryCta: {
      label: 'View My Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get In Touch',
      href: '#contact',
    },
  },

  about: {
    title: 'About Me',
    subtitle: 'Engineering foundation meets practical software and DevOps curiosity.',
    paragraphs: [
      'I am pursuing a B.Tech in Electronics and Communication Engineering at B.S. Abdur Rahman Crescent Institute of Science and Technology.',
      'My technical interests include digital electronics, computer networks, programming, Linux, cloud computing, and DevOps.',
      'I have gained practical exposure through academic projects and a DevOps internship, where I explored version control, Linux commands, AWS EC2, Docker, Nginx, and CI/CD workflows.',
      'Apart from technology, I enjoy digital design, drawing, illustration, and video editing. I believe in continuous learning and developing both technical and creative skills.',
    ],
  },

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      icon: 'Code2',
      items: [
        { name: 'C++', level: 'Intermediate', percent: 75 },
        { name: 'Python', level: 'Intermediate', percent: 75 },
      ],
    },
    {
      id: 'web',
      title: 'Web Development',
      icon: 'Globe',
      items: [
        { name: 'HTML', level: 'Intermediate', percent: 80 },
        { name: 'CSS', level: 'Intermediate', percent: 75 },
        { name: 'JavaScript', level: 'Intermediate', percent: 70 },
        { name: 'React', level: 'Hands-on', percent: 65 },
      ],
    },
    {
      id: 'ece',
      title: 'Electronics and Communication',
      icon: 'Cpu',
      items: [
        { name: 'Digital Electronics', level: 'Core', percent: 80 },
        { name: 'Circuit Analysis', level: 'Core', percent: 80 },
        { name: 'Network Analysis', level: 'Core', percent: 75 },
        { name: 'Computer Networks', level: 'Intermediate', percent: 70 },
        { name: '8086 Microprocessor', level: 'Hands-on', percent: 70 },
        { name: '8051 Microcontroller', level: 'Hands-on', percent: 70 },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      icon: 'Wrench',
      items: [
        { name: 'MATLAB', level: 'Hands-on', percent: 70 },
        { name: 'Multisim', level: 'Hands-on', percent: 75 },
        { name: 'Visual Studio Code', level: 'Proficient', percent: 85 },
        { name: 'Git', level: 'Hands-on', percent: 75 },
        { name: 'GitHub', level: 'Hands-on', percent: 75 },
        { name: 'Figma', level: 'Intermediate', percent: 75 },
      ],
    },
    {
      id: 'devops',
      title: 'DevOps and Cloud',
      icon: 'Cloud',
      items: [
        { name: 'Linux Basics', level: 'Hands-on', percent: 70 },
        { name: 'AWS EC2', level: 'Foundational', percent: 65 },
        { name: 'Docker', level: 'Foundational', percent: 65 },
        { name: 'Nginx', level: 'Foundational', percent: 65 },
        { name: 'GitHub Actions', level: 'Foundational', percent: 60 },
        { name: 'CI/CD Fundamentals', level: 'Foundational', percent: 60 },
        { name: 'Cloud Computing Basics', level: 'Foundational', percent: 65 },
      ],
    },
  ],

  projects: [
    {
      id: 'it-asset',
      title: 'Employee IT Asset Management and Compliance System',
      description:
        'A web-based application designed to manage employee IT assets and monitor system compliance.',
      features: [
        'IT asset inventory management.',
        'Employee and device information.',
        'Antivirus status monitoring.',
        'User privilege tracking.',
        'Asset search and filtering.',
        'System diagnostics.',
      ],
      technologies: [
        'React',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Python FastAPI',
        'Docker',
        'Docker Compose',
        'GitHub Actions',
      ],
      github: 'https://github.com/maha-0730/IT_Asset',
    },
    {
      id: 'cinehub',
      title: 'CineHub – Movie Recommendation Platform',
      description:
        'A full-stack movie browsing and recommendation application that allows users to explore movies and discover similar content.',
      features: [
        'Trending movies.',
        'Top-rated movies.',
        'Movie search.',
        'Genre filtering.',
        'Movie details.',
        'Similar movie recommendations.',
        'Responsive user interface.',
      ],
      technologies: ['React', 'Node.js', 'Express.js', 'JavaScript', 'CSS'],
      github: 'https://github.com/maha-0730/cinehub',
    },
    {
      id: 'static-website',
      title: 'Static Website Deployment',
      description:
        'A static website deployment project created to understand basic web hosting and DevOps workflows.',
      features: [
        'Static website development.',
        'Git and GitHub version control.',
        'Linux server fundamentals.',
        'AWS EC2 deployment.',
        'Nginx web server configuration.',
      ],
      technologies: ['HTML', 'Git', 'GitHub', 'Linux', 'AWS EC2', 'Nginx'],
      github: 'https://github.com/maha-0730/my-static-website',
    },
  ],

  experience: [
    {
      role: 'DevOps Intern',
      company: 'JustAct',
      location: 'Thoraipakkam, Chennai',
      duration: '30 Days (June–July)',
      summary:
        'Completed a practical internship focused on learning DevOps fundamentals and working with cloud infrastructure and deployment tools.',
      learnings: [
        'Git and GitHub',
        'Linux commands',
        'AWS EC2 Ubuntu instance',
        'SSH remote connections',
        'PuTTY and VS Code Remote SSH',
        'Nginx installation and configuration',
        'Static website deployment',
        'Node.js and npm',
        'Docker images and containers',
        'Dockerfile creation',
        'GitHub Actions CI workflow',
        'CI/CD fundamentals',
      ],
    },
  ],

  certifications: [
    {
      title: 'Linux Training Certification',
      issuer: 'IIT Bombay Spoken Tutorial Project',
      date: 'November 2025',
    },
    {
      title: 'Silicon to Circuit: Practical Training in SiC Power Converters',
      issuer: 'IEEE, B.S. Abdur Rahman Crescent Institute of Science and Technology',
      date: 'September 2025',
    },
  ],

  creativeInterests: {
    title: 'Beyond Technology',
    subtitle: 'Creative outlets that complement my engineering mindset.',
    items: [
      {
        title: 'Digital Design and UI',
        description: 'Creating layouts and product designs using Figma.',
        icon: 'Palette',
      },
      {
        title: 'Drawing and Illustration',
        description: 'Sketching and creative artwork.',
        icon: 'PenTool',
      },
      {
        title: 'Video Editing',
        description: 'Exploring visual storytelling and creative editing.',
        icon: 'Film',
      },
    ],
  },

  contact: {
    title: "Let's Connect",
    description:
      'I am always interested in learning, exploring opportunities, and connecting with people who share similar interests.',
  },
};
