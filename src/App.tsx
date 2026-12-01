import EmailAddress from './components/EmailAddress';
import SmartHome from './components/SmartHome';
import EnterpriseWork from './components/EnterpriseWork';
import WorkShowcase from './components/WorkShowcase';
import Hero from './components/Hero';
import { lazy, Suspense, useEffect, useState, type CSSProperties } from 'react';
import content from './content';
const ProjectDialog = lazy(() => import('./components/ProjectDialog'));
const Arrow = () => <span aria-hidden="true">↗</span>;
export default function App() {
  const [project, setProject] = useState<typeof content.projects[number] | null>(null);
  const [translated, setTranslated] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [compactNav, setCompactNav] = useState(false);
  useEffect(() => {
    let frame = 0;
    const sections = [['work','work'],['enterprise','work'],['smart-home','smartHome'],['approach','approach'],['about','about'],['contact','contact']];
    const update = () => {
      frame = 0;
      setCompactNav(scrollY > 32);
      let current = '';
      const marker = Math.max(120, innerHeight * .25);
      for (const [id,key] of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = key;
      }
      setActiveSection(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    addEventListener('scroll',schedule,{passive:true}); addEventListener('resize',schedule); update();
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll',schedule); removeEventListener('resize',schedule); };
  }, []);
  useEffect(() => { const hero = document.querySelector('.identity-hero'); if (!hero) return; const observer = new IntersectionObserver(([entry]) => setShowTop(!entry.isIntersecting)); observer.observe(hero); return () => observer.disconnect(); }, []);
  const {profile,approach,about,experiment,contact} = content;
  useEffect(() => { const observer = new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target);}}), {threshold: .08}); document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); return () => observer.disconnect(); }, []);
  const theme = Object.fromEntries(Object.entries(content.theme).map(([key,value])=>[`--${key}`,value])) as CSSProperties;
  return <div style={theme} id="top"><a href="#main" className="skip-link">Skip to content</a>
    <header className={`site-header${compactNav?' is-scrolled':''}`}><a className="wordmark" href="#top" aria-label={`${profile.name} home`}>alex stopa</a><button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'Close':'Menu'}</button><nav id="navigation" className={menuOpen?'open':''} aria-label="Main navigation">{(['work','smartHome','approach','about'] as const).map(key=><a key={key} aria-current={activeSection===key?'location':undefined} href={`#${key==='smartHome'?'smart-home':key}`} onClick={()=>{setMenuOpen(false);setActiveSection(key)}}>{content.navigation[key]}</a>)}<a href={`mailto:${profile.email}`} className="nav-contact" aria-current={activeSection==='contact'?'location':undefined} onClick={()=>setMenuOpen(false)}>{content.navigation.contact}<Arrow/></a></nav></header>
    <main id="main"><Hero />
    <div className="highlights section-pad">{content.highlights.map(item=><div key={item.value}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
    <WorkShowcase open={setProject} /><EnterpriseWork /><SmartHome />
    <section id="approach" className="approach section-pad"><div className="section-heading reveal"><p className="eyebrow">{approach.eyebrow}</p><div><h2 className="preserve-lines">{approach.title}</h2><p>{approach.intro}</p></div></div><div className="translation reveal"><div className="translation-top"><span className="eyebrow">{translated?approach.humanLabel:approach.technicalLabel}</span><button className="translate-toggle" role="switch" aria-checked={translated} onClick={()=>setTranslated(!translated)}><span className="switch-track"><span/></span>{approach.toggleLabel}</button></div><p key={String(translated)}>{translated?approach.human:approach.technical}</p><span className="translation-foot">{translated?'Complexity, translated.':'The architecture behind the idea.'} <span aria-hidden="true">↔</span></span></div><div className="principles">{approach.items.map(item=><article key={item.number} className="reveal"><span className="eyebrow">/{item.number}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></section>
    <section id="about" className="about section-pad"><div className="about-intro reveal"><p className="eyebrow">{about.eyebrow}</p><h2>{about.title}</h2><p>{about.body}</p><p>{about.second}</p><a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">{about.resumeLabel}<Arrow/></a><div className="skills">{about.skills.map(skill=><span key={skill}>{skill}</span>)}</div></div><div className="timeline">{about.history.map(item=><article className="reveal" key={item.company}><p className="eyebrow">{item.period}</p><h3>{item.company}</h3><h4>{item.role}</h4><p>{item.description}</p></article>)}</div></section>
    <aside className="experiment section-pad reveal"><div className="experiment-icon" aria-hidden="true">✳</div><div><p className="eyebrow">{experiment.eyebrow}</p><h2 className="preserve-lines">{experiment.title}</h2><p>{experiment.body}</p></div></aside>
    <section id="contact" className="contact section-pad"><p className="eyebrow">{contact.eyebrow}</p><a className="contact-title" href={`mailto:${profile.email}`}><h2 className="preserve-lines">{contact.title}</h2><span className="contact-arrow"><Arrow/></span></a><EmailAddress /><div className="contact-bottom"><a href={`mailto:${profile.email}`} className="text-link">{contact.cta} <Arrow/></a><div><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.resume} target="_blank" rel="noreferrer">Resume ↗</a></div></div></section></main>
    {showTop && !project && <a className="scroll-to-top" href="#top" aria-label={contact.back}><span aria-hidden="true">↑</span></a>}<footer className="section-pad"><span>© {new Date().getFullYear()} {profile.name}</span><span>{contact.footer}</span><a href="#top">{contact.back} ↑</a></footer>{project && <Suspense fallback={<div className="loading-note" role="status">Opening project…</div>}><ProjectDialog project={project} close={()=>setProject(null)}/></Suspense>}</div>;
}





