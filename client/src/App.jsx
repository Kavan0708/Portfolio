import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Layers3, GraduationCap, MapPin, Send, CheckCircle2, ExternalLink } from 'lucide-react';
import { projects } from './data/projects';

const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS', 'Responsive UI'] },
  { group: 'Backend', items: ['Flask', 'FastAPI', 'Node.js', 'Express'] },
  { group: 'Database & tools', items: ['MySQL', 'MongoDB', 'SQLite', 'Git & GitHub'] },
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];
  return <header className="site-header"><a className="brand" href="#home"><span className="brand-mark">K.</span><span>KAVAN<span className="brand-dot">.</span></span></a><nav className={open ? 'nav nav-open' : 'nav'}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15}/></a></nav><button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></header>;
}

function ProjectCard({ project }) {
  const hasDemo = Boolean(project.liveDemo.trim());
  const hasGithub = Boolean(project.github.trim());
  return <article className={`project-card accent-${project.accent}`}>
    <div className="project-top"><span className="project-number">/{project.number}</span><span className="project-category">{project.category}</span></div>
    <div className="project-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><Code2 size={34}/></div><span className="art-caption">BUILD · CREATE · SOLVE</span></div>
    <div className="project-info"><div className="project-title-row"><h3>{project.name}</h3><span className="project-arrow"><ArrowUpRight size={19}/></span></div><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="project-actions">{hasDemo ? <a className="button button-primary button-small" href={project.liveDemo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14}/></a> : <span className="button button-disabled button-small" title="Add the deployed URL in client/src/data/projects.js">Demo coming soon</span>}{hasGithub ? <a className="button button-outline button-small" href={project.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a> : <span className="button button-outline button-small button-muted"><Github size={15}/> GitHub soon</span>}</div>
    </div>
  </article>;
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setBusy(true); setStatus({ type: '', text: '' });
    try {
      const response = await fetch('https://formspree.io/f/xqpbgvja', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to send message.');
      setStatus({ type: 'success', text: 'Your message was sent. Thank you for reaching out!' }); setForm({ name: '', email: '', message: '' });
    } catch (err) { setStatus({ type: 'error', text: err.message || 'Could not connect. Please try again.' }); }
    finally { setBusy(false); }
  }
  return <form className="contact-form" onSubmit={submit}><div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} placeholder="Your name" minLength="2" maxLength="80" required/></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" maxLength="160" required/></label></div><label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me about your idea..." minLength="10" maxLength="3000" rows="5" required/></label><button className="button button-primary send-button" disabled={busy}>{busy ? 'Sending...' : 'Send message'} <Send size={16}/></button>{status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}</form>;
}

export default function App() {
  return <><Header/><main>
    <section className="hero section-wrap" id="home"><div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</div><p className="hero-kicker">HELLO, I'M</p><h1>Kavan<span className="hero-period">.</span><br/><span className="outline-text">Developer</span></h1><p className="hero-description">I build thoughtful digital experiences with code, creativity and a little curiosity. Computer Science student exploring the world of AI and full-stack development.</p><div className="hero-actions"><a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17}/></a><a href="#contact" className="text-link">Get in touch <ArrowUpRight size={15}/></a></div><div className="hero-meta"><span><MapPin size={14}/> Ahmedabad, India</span><span><Code2 size={14}/> CSE · Artificial Intelligence</span></div></div><div className="hero-visual"><div className="visual-glow"/><div className="visual-grid"/><div className="floating-code code-top"><span>const</span> passion = <b>"build"</b>;</div><div className="profile-orbit"><div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><div className="profile-monogram">K<span>.</span></div><div className="orbit-chip chip-one"><Code2 size={17}/></div><div className="orbit-chip chip-two"><Sparkles size={17}/></div><div className="orbit-chip chip-three">AI</div></div><div className="floating-code code-bottom"><span>while</span> (learning) {'{'}<br/>&nbsp;&nbsp;keepBuilding();<br/>{'}'}</div><div className="visual-index">PORTFOLIO / 2026</div></div><a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a></section>

    <section className="about section-wrap section-space" id="about"><div className="section-label">01 / ABOUT ME</div><div className="about-grid"><h2>Curious mind.<br/><span className="muted-heading">Builder at heart.</span></h2><div className="about-copy"><p className="large-copy">I'm Kavan, a developer who enjoys turning ideas into useful digital products.</p><p>My journey started with a Diploma in Computer Engineering and continues with Computer Science Engineering focused on Artificial Intelligence. I enjoy learning by building real projects, solving problems and exploring new technologies.</p><div className="about-facts"><div><GraduationCap size={19}/><span><b>Currently studying</b><small>CSE with Artificial Intelligence</small></span></div><div><Layers3 size={19}/><span><b>What I enjoy</b><small>Full-stack development · AI projects</small></span></div></div></div></div></section>

    <section className="skills section-wrap section-space" id="skills"><div className="section-heading"><div><div className="section-label">02 / MY TOOLKIT</div><h2>Skills & <span className="muted-heading">technologies.</span></h2></div><p>Tools I use to bring ideas to life, and technologies I'm continuously exploring.</p></div><div className="skills-grid">{skills.map((group, i) => <div className="skill-group" key={group.group}><span className="skill-index">0{i + 1}</span><h3>{group.group}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></section>

    <section className="projects section-wrap section-space" id="projects"><div className="section-heading"><div><div className="section-label">03 / SELECTED WORK</div><h2>Things I've <span className="muted-heading">built.</span></h2></div><p>A few projects where I experiment, learn and turn challenges into working products.</p></div><div className="projects-grid">{projects.map(project => <ProjectCard key={project.name} project={project}/>)}</div><p className="demo-note"><span className="status-dot"/> Live demo links become active when the projects are deployed. Update their URLs in <code>client/src/data/projects.js</code>.</p></section>

    <section className="education section-wrap section-space"><div className="section-label">04 / EDUCATION</div><h2>Learning is a <span className="muted-heading">continuous process.</span></h2><div className="education-list"><div className="education-item"><span className="education-year">CURRENT</span><div><h3>Computer Science Engineering – Artificial Intelligence</h3><p>JG University</p></div><span className="education-mark"><GraduationCap/></span></div><div className="education-item"><span className="education-year">COMPLETED</span><div><h3>Diploma in Computer Engineering</h3><p>LJ University</p></div><span className="education-mark"><CheckCircle2/></span></div></div></section>

    <section className="contact section-wrap section-space" id="contact"><div className="section-label">05 / GET IN TOUCH</div><div className="contact-grid"><div><h2>Have an idea?<br/><span className="muted-heading">Let's build it.</span></h2><p className="contact-intro">Have a project, opportunity or just want to say hello? Send me a message.</p><a className="contact-direct" href="mailto:chavdakavan5201@gmail.com">
  <Mail size={18}/>
  <span>
    <small>EMAIL</small>
    <b>chavdakavan5201@gmail.com</b>
  </span>
</a>
<div className="social-links">
  <a href="https://github.com/Kavan0708" target="_blank" rel="noreferrer">
    <Github size={17}/> GitHub <ArrowUpRight size={14}/>
  </a>
  <a href="https://www.linkedin.com/in/kavan-chavda-53703a336/" target="_blank" rel="noreferrer">
    <Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/>
  </a>
</div>
</div><ContactForm/></div></section>
  </main><footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">K.</span><span>KAVAN<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity.</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} Kavan</span></footer></>;
}
