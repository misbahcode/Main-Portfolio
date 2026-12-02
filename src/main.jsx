import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const EMAIL = 'misbahasim5278@gmail.com';

const profileLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohdmisbah/', code: 'in' },
  { label: 'GitHub', href: 'https://github.com/misbahcode', code: 'gh' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/misbahcodes/', code: 'lc' },
];

const projects = [
  {
    index: '01',
    type: 'SECURITY / BACKEND',
    name: 'Digital Authentication System',
    summary: 'One secure gateway. Six ways to sign in.',
    detail: 'A Spring Boot authentication platform that brings Email OTP, Mobile OTP, Puzzle CAPTCHA, Text CAPTCHA, Magic Link and QR login under one roof. Built with encrypted passwords, session management, activity logs and role-based access control.',
    stack: ['Spring Boot', 'Spring Security', 'JPA', 'MySQL', 'RBAC'],
    href: 'https://github.com/misbahcode/Digital-Authentication-System',
    visual: 'auth',
    meta: 'C-DAC PGCP-AC · 1 month',
  },
  {
    index: '02',
    type: 'VOICE / INTERACTION',
    name: 'INERTIA',
    summary: 'A virtual assistant that listens and responds.',
    detail: 'A voice-enabled browser assistant using the Web Speech APIs for hands-free navigation and command processing. Its responsive interface turns spoken intent into real-time web actions.',
    stack: ['JavaScript', 'Web Speech API', 'HTML5', 'CSS3'],
    href: 'https://github.com/misbahcode/INERTIA---A-Virtual-Assistant',
    visual: 'inertia',
    meta: 'Minor project · 6 months',
  },
  {
    index: '03',
    type: 'EDTECH / JAVA',
    name: 'University Result Application',
    summary: 'Academic records, organized and ready to publish.',
    detail: 'An automated web portal for managing student performance records and generating results, backed by relational storage for dependable data retrieval.',
    stack: ['Java', 'Servlets', 'JSP', 'JDBC', 'MySQL'],
    href: 'https://github.com/misbahcode/University-Result-Application',
    visual: 'results',
    meta: 'Major project · 6 months',
  },
];

const skillGroups = [
  { label: 'BACKEND & JAVA', skills: ['Java', 'Spring Boot', 'Spring Security', 'Spring MVC', 'Hibernate', 'JPA', 'JDBC', 'REST APIs'] },
  { label: 'FRONTEND', skills: ['JavaScript', 'React', 'HTML5', 'CSS3', 'Thymeleaf', 'WordPress'] },
  { label: 'DATA & TOOLING', skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'GitHub', 'Maven'] },
  { label: 'AI & SECURITY', skills: ['LLM integration', 'Generative AI', 'Prompt engineering', 'JWT', 'RBAC', 'OTP', 'CAPTCHA'] },
];

const credentials = [
  { name: 'Generative AI training', issuer: 'C-DAC · Infoway Technologies' },
  { name: 'Full Stack Web Development with AI', issuer: 'Internshala', href: 'https://trainings.internshala.com/s/v/718321/22fdfbdd' },
  { name: 'JavaScript · Intermediate', issuer: 'HackerRank', href: 'https://www.hackerrank.com/certificates/6e266f66ea1d' },
  { name: 'SQL · Advanced', issuer: 'HackerRank', href: 'https://www.hackerrank.com/certificates/a6ea499f75ec' },
  { name: 'Java · Basic', issuer: 'HackerRank', href: 'https://www.hackerrank.com/certificates/068268f04e2c' },
  { name: 'Software Engineer', issuer: 'HackerRank', href: 'https://www.hackerrank.com/certificates/694b71ccbcbe' },
  { name: 'Human Computer Interaction', issuer: 'NPTEL', href: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs38/Course/NPTEL25CS38S65370435804241699.pdf' },
  { name: 'Fundamentals of Object Oriented Programming', issuer: 'NPTEL', href: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs34/Course/NPTEL25CS34S55370367604241699.pdf' },
  { name: 'Cloud Computing', issuer: 'NPTEL', href: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs11/Course/NPTEL25CS11S95370047104241699.pdf' },
];

function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function SocialLink({ item }) {
  return (
    <a className="social-link" href={item.href} target="_blank" rel="noreferrer">
      <span className="social-code">{item.code}</span>{item.label}<Arrow diagonal />
    </a>
  );
}

function ProjectArt({ kind }) {
  if (kind === 'auth') {
    return (
      <div className="art auth-art" aria-hidden="true">
        <div className="auth-orbit orbit-one" /><div className="auth-orbit orbit-two" />
        <div className="auth-core"><span className="lock-shackle" /><span className="lock-body">✳</span></div>
        <span className="orbit-tag tag-otp">OTP</span><span className="orbit-tag tag-qr">QR</span><span className="orbit-tag tag-pass">PASSKEY</span>
      </div>
    );
  }
  if (kind === 'inertia') {
    return (
      <div className="art inertia-art" aria-hidden="true">
        <div className="sound-wave wave-left"><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="voice-disc"><span>◖</span><b>◉</b><span>◗</span></div>
        <div className="sound-wave wave-right"><i /><i /><i /><i /><i /><i /><i /></div>
        <span className="voice-caption">LISTENING...</span>
      </div>
    );
  }
  return (
    <div className="art results-art" aria-hidden="true">
      <div className="result-window"><div className="window-top"><span /><span /><span /><b>RESULT / 2025</b></div>
        <div className="result-line"><span>STUDENT</span><b>M. KHAN</b></div>
        <div className="result-line"><span>SEMESTER</span><b>06</b></div>
        <div className="result-line"><span>CGPA</span><b>8.74</b></div>
        <div className="result-grade">A<span>+</span></div>
      </div>
      <div className="result-stamp">PUBLISHED<br />✓ VERIFIED</div>
    </div>
  );
}

function Header({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Mohammad Misbah home"><span className="brand-mark">M<span>.</span></span><span className="brand-name">MOHAMMAD<br />MISBAH</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#work">Work<span>01</span></a><a href="#about">About<span>02</span></a><a href="#contact">Contact<span>03</span></a>
      </nav>
      <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'}>
        <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span><span className="theme-toggle-label">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
      </button>
      <a className="header-cta" href="#contact">LET'S TALK <Arrow diagonal /></a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> FULL-STACK JAVA DEVELOPER <span className="eyebrow-city">/ DELHI, INDIA</span></div>
        <h1>Making<br /><span className="outline-word">complex</span><br />feel <em>simple.</em></h1>
        <p className="hero-intro">I build secure, human-friendly software with Java, thoughtful design and a little curiosity for what's next.</p>
        <div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE MY WORK <Arrow /></a><a className="text-link" href="#about">A LITTLE ABOUT ME <span>↓</span></a></div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration of connected systems">
        <div className="hero-grid" />
        <div className="hero-star star-a">✳</div><div className="hero-star star-b">✳</div><div className="hero-star star-c">+</div>
        <div className="hero-orbit hero-orbit-a" /><div className="hero-orbit hero-orbit-b" />
        <div className="hero-sphere"><div className="sphere-shine" /><span className="sphere-monogram">m.</span></div>
        <div className="hero-note note-top"><span>BUILDING WITH</span><b>JAVA <i>+</i> CURIOSITY</b></div>
        <div className="hero-note note-bottom"><span>THINK · BUILD · IMPROVE</span><b>GOOD SYSTEMS<br />FEEL INVISIBLE.</b></div>
        <div className="hero-index">01 / 04</div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE <b>↓</b></span><span>JAVA · SECURITY · AI · PRODUCT</span><span>MM / 2026</span></div>
    </section>
  );
}

function Marquee() {
  const words = ['SECURE BY DESIGN', 'BUILT FOR PEOPLE', 'BACKEND THINKING', 'DETAILS MATTER'];
  return <div className="marquee" aria-label="Secure by design. Built for people. Backend thinking. Details matter."><div className="marquee-track">{[...words, ...words].map((word, i) => <span key={`${word}-${i}`}>{word}<i>✳</i></span>)}</div></div>;
}

function Work() {
  return (
    <section className="work-section page-wrap" id="work">
      <div className="section-heading reveal"><div><p className="section-kicker">SELECTED WORK <span>— 2023 / 2026</span></p><h2>Ideas into<br /><em>interfaces.</em></h2></div><p className="section-aside">A few projects where I connected solid engineering with clear, useful experiences.</p></div>
      <div className="project-list">
        {projects.map((project) => (
          <article className={`project-card ${project.visual} reveal`} key={project.index}>
            <div className="project-visual"><ProjectArt kind={project.visual} /><span className="project-count">PROJECT / {project.index}</span></div>
            <div className="project-info"><div className="project-meta"><span>{project.type}</span><span>{project.meta}</span></div>
              <h3>{project.name}</h3><p className="project-summary">{project.summary}</p><p className="project-detail">{project.detail}</p>
              <div className="tag-row">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              <a className="project-link" href={project.href} target="_blank" rel="noreferrer">VIEW ON GITHUB <Arrow diagonal /></a>
            </div>
          </article>
        ))}
      </div>
      <div className="more-work reveal"><span className="more-work-mark">+</span><div><b>ALSO IN THE BUILD LOG</b><p>Puzzle CAPTCHA service · Jakarta EE bookstore (12+ critical bugs resolved) · Spring MVC library and employee management systems</p></div></div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-top page-wrap">
        <div className="about-intro reveal"><p className="section-kicker">A LITTLE CONTEXT <span>— 02</span></p><h2>Engineer by<br />practice. <em>Curious</em><br />by default.</h2><p className="about-copy">I'm Mohammad, a full-stack Java developer based in Pune. I enjoy taking a project from its data model to the moment it feels effortless to use. My work sits at the intersection of dependable backend systems, accessible interfaces and emerging AI tools.</p>
          <div className="social-list">{profileLinks.map((item) => <SocialLink item={item} key={item.label} />)}</div>
        </div>
        <div className="about-side reveal"><div className="about-stamp"><span>SOFTWARE<br />WITH INTENT</span><b>✳</b></div><div className="about-facts"><div><span>BASED IN</span><b>Pune, India</b></div><div><span>FOCUS</span><b>Java · Full-stack · AI</b></div><div><span>EXPERIENCE</span><b>GAOTek Inc. · 2025</b></div><div><span>EDUCATION</span><b>C-DAC · PGCP-AC</b></div></div></div>
      </div>
      <div className="experience-strip page-wrap reveal"><span className="strip-label">EXPERIENCE</span><div className="strip-main"><b>Website Developer Intern</b><span>GAOTek Inc. · Remote · Toronto, Canada</span></div><div className="strip-date">MAY — AUG<br />2025</div><p>Built responsive web experiences with HTML, CSS, JavaScript and WordPress, refining layouts across mobile and desktop.</p></div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section page-wrap">
      <div className="skills-title reveal"><p className="section-kicker">TOOLS IN THE KIT <span>— 03</span></p><h2>Built on the<br /><em>right layer.</em></h2><p>Comfortable moving from auth logic and data models to the details on screen.</p></div>
      <div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-group reveal" key={group.label}><span className="skill-number">0{index + 1}</span><div><p>{group.label}</p><div className="skill-chips">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></div>)}</div>
      <div className="education-block reveal"><div className="education-heading"><p className="section-kicker">LEARNING NEVER STOPS <span>— 04</span></p><h3>Education &amp; <em>certifications</em></h3></div>
        <div className="education-timeline">
          <div className="education-item"><span className="edu-year">2026</span><div><b>Post Graduate Diploma, Advanced Computing</b><span>C-DAC · Pune · Feb — Aug 2026</span></div><span className="edu-mark">01</span></div>
          <div className="education-item"><span className="edu-year">2022—25</span><div><b>B.Tech, Computer Science &amp; Engineering</b><span>Jamia Hamdard · New Delhi</span></div><span className="edu-mark">02</span></div>
          <div className="education-item"><span className="edu-year">2019—22</span><div><b>Diploma, Computer Science &amp; Engineering</b><span>Jamia Millia Islamia · New Delhi</span></div><span className="edu-mark">03</span></div>
        </div>
        <div className="credentials"><span className="credential-label">SELECTED CREDENTIALS</span>{credentials.map(({ name, issuer, href }) => <div className="credential" key={name}><span>{name}</span><small>{issuer}</small>{href ? <a className="credential-action" href={href} target="_blank" rel="noreferrer" aria-label={`View ${name} credential`}>↗</a> : <b>✳</b>}</div>)}</div>
      </div>
    </section>
  );
}

function Contact() {
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name')?.toString().trim();
    const fromEmail = form.get('email')?.toString().trim();
    const project = form.get('project')?.toString().trim();
    const message = form.get('message')?.toString().trim();
    const subject = `Portfolio enquiry${project ? ` — ${project}` : ''}`;
    const body = `Hi Mohammad,\n\n${message}\n\n— ${name}\n${fromEmail}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (/Android/i.test(navigator.userAgent)) {
      const appUrl = `intent://${EMAIL}?subject=${encodedSubject}&body=${encodedBody}#Intent;scheme=mailto;package=com.google.android.gm;end`;
      openMobileMailApp(appUrl, gmailUrl);
    } else if (isIOS) {
      const appUrl = `googlegmail://co?to=${encodeURIComponent(EMAIL)}&subject=${encodedSubject}&body=${encodedBody}`;
      openMobileMailApp(appUrl, gmailUrl);
    } else {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    }
    setOpened(true);
  }

  function openMobileMailApp(appUrl, fallbackUrl) {
    let appWasOpened = false;
    let fallbackTimer;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        appWasOpened = true;
        window.clearTimeout(fallbackTimer);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.location.href = appUrl;
    fallbackTimer = window.setTimeout(() => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (!appWasOpened && !document.hidden) window.location.href = fallbackUrl;
    }, 1500);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner page-wrap">
        <div className="contact-heading reveal"><p className="section-kicker">HAVE A GOOD ONE? <span>— 05</span></p><h2>Let's make<br />something <em>matter.</em></h2><p>Have a role, an idea or a tricky system to untangle? Send a note and let's start there.</p><button className="email-copy" type="button" onClick={copyEmail}><span>{EMAIL}</span><b>{copied ? 'COPIED ✓' : 'COPY EMAIL +'}</b></button>
          <div className="contact-socials">{profileLinks.slice(0, 2).map((item) => <SocialLink item={item} key={item.label} />)}<a className="social-link" href="https://www.instagram.com/miisbxh" target="_blank" rel="noreferrer"><span className="social-code">ig</span>Instagram<Arrow diagonal /></a><SocialLink item={profileLinks[2]} key={profileLinks[2].label} /></div>
        </div>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-top"><span>01 — A QUICK INTRO</span><span>ABOUT 1 MIN</span></div>
          <label>Your name<input name="name" type="text" placeholder="Jane Smith" autoComplete="name" required /></label>
          <label>Email address<input name="email" type="email" placeholder="jane@company.com" autoComplete="email" required /></label>
          <label>What are you thinking about?<input name="project" type="text" placeholder="A project, a role, a hello..." /></label>
          <label>Your message<textarea name="message" rows="4" placeholder="A few details to get us started..." required /></label>
          <button className="button button-lime submit-button" type="submit">SEND MESSAGE <Arrow diagonal /></button>
          <p className="form-note" aria-live="polite">{opened ? <>Gmail should be open with your draft. <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`} target="_blank" rel="noreferrer">Open Gmail again ↗</a></> : <>Opens a prefilled Gmail draft. You can review it before sending.</>}</p>
        </form>
      </div>
      <footer className="site-footer page-wrap"><a className="footer-brand" href="#top">MM<span>.</span></a><span>BUILT BY MISBAH · DELHI, INDIA</span><a href="#top">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} MOHAMMAD MISBAH</span></footer>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return <><Header theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} /><main><Hero /><Marquee /><Work /><About /><Skills /><Contact /></main></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
