import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Download, Github, Linkedin, Mail, Phone, ArrowDown, ExternalLink, ChevronDown } from 'lucide-react'
import { contact, projects, experience, skills, qualities } from './data.js'
gsap.registerPlugin(ScrollTrigger)

const Underline = ({ color = '#6B3540' }) => (
  <svg className="ul" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
    <path d="M3 9 C60 3, 120 12, 180 6 S270 8, 297 4" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
)

function Project({ p }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="proj reveal">
      <div className="shot">{p.image ? <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" /> : <span className="hand">add screenshot</span>}</div>
      <h3>{p.name}</h3>
      <p>{p.short}</p>
      <div className="tags">{p.tools.map(t => <span key={t}>{t}</span>)}</div>
      <button className="more" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Less' : 'Details'} <ChevronDown size={14} className={open ? 'flip' : ''} /></button>
      {open && <dl><dt>Problem</dt><dd>{p.problem}</dd><dt>My approach</dt><dd>{p.approach}</dd><dt>Business relevance</dt><dd>{p.outcome}</dd></dl>}
      {p.link && <a className="plink" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel} <ExternalLink size={14} /></a>}
    </article>
  )
}

export default function App() {
  const root = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { document.documentElement.classList.add('still'); return }
    const ctx = gsap.context(() => {
      gsap.from('.hero-h span', { y: 24, opacity: 0, duration: .8, stagger: .15, ease: 'power2.out' })
      gsap.utils.toArray('.ul path').forEach(p => {
        const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l })
        gsap.to(p, { strokeDashoffset: 0, duration: 1, delay: .4, ease: 'power1.inOut', scrollTrigger: { trigger: p, start: 'top 90%' } })
      })
      gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, { opacity: 0, y: 18, duration: .6, scrollTrigger: { trigger: el, start: 'top 90%' } }))
      gsap.to('.float', { y: -8, rotation: 3, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: .4 })
    }, root)
    return () => ctx.revert()
  }, [])

  const links = [
    contact.email && { href: `mailto:${contact.email}`, icon: Mail, label: contact.email },
    contact.linkedin && { href: contact.linkedin, icon: Linkedin, label: 'LinkedIn' },
    contact.github && { href: contact.github, icon: Github, label: 'GitHub' },
    contact.phone && { href: `tel:${contact.phone}`, icon: Phone, label: contact.phone }
  ].filter(Boolean)

  return (
    <div ref={root}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><filter id="pencil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="g" /><feDisplacementMap in="SourceGraphic" in2="g" scale="2.2" result="d" /><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="9" result="s" /><feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.55" result="m" /><feComposite in="d" in2="m" operator="in" /></filter></svg>
      <a className="skip" href="#work">Skip to work</a>
      <nav className="nav" aria-label="Main">
        <a href="#home" className="hand logo">Adista</a>
        <div>{[['about','About'],['work','Work'],['skills','Skills'],['contact','Contact']].map(([i,l]) => <a key={i} href={`#${i}`}>{l}</a>)}
          <a className="btn small" href={contact.resume} download>Resume</a></div>
      </nav>

      <header id="home" className="hero wrap">
        <div>
          <h1 className="hero-h"><span className="hi">Hi, I am</span><span className="name">Adista<br />Nautiyal.<Underline /></span></h1>
          <p className="roles">Product Thinking · Business Analytics · Operations</p>
          <p className="tag">Understanding problems, connecting insights and finding meaningful solutions.</p>
          <div className="btns">
            <a className="btn" href="#work">Explore my work <ArrowDown size={16} /></a>
            <a className="btn ghost" href={contact.resume} download><Download size={16} /> Download resume</a>
          </div>
          <div className="socials" aria-label="Social links">{links.map(l => <a key={l.label} href={l.href} aria-label={l.label} target="_blank" rel="noreferrer"><l.icon size={20} /></a>)}</div>
        </div>
        <figure className="char"><img src="/assets/hero.gif" alt="Illustration of Adista typing on a laptop, smiling and waving" width="520" height="520" /></figure>
        
      </header>

      <section id="about" className="wrap about">
        <div className="reveal about-text">
          <h2>About me<Underline color="#5A6247" /></h2>
          <p>I'm a final-year Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning, drawn to product management, business analytics and operations. I like understanding a problem properly, finding the pattern in the data and turning it into a practical solution.</p>
          <p>Data reporting, dashboard development and event coordination have sharpened my analytical and organisational skills. I'm curious and creative, work best in teams, and enjoy bringing different perspectives together to reach a clear outcome.</p>
          <ul className="notes">{qualities.map(q => <li key={q}>{q}</li>)}</ul>
        </div>
        <figure className="reveal stand"><img src="/assets/standing.png" alt="Illustration of Adista standing with hands on hips" loading="lazy" /><span className="hand note">curious, analytical, collaborative</span></figure>
      </section>

      <section id="work" className="wrap">
        <h2 className="reveal">Things I've built.<Underline /></h2>
        <div className="grid">{projects.map(p => <Project key={p.name} p={p} />)}</div>

        <h3 className="sub reveal">Beyond the code: experience and teamwork</h3>
        <div className="exp">{experience.map(e => (
          <div key={e.org} className="reveal"><b>{e.org}</b><span>{e.role}</span><small>{e.note}</small></div>))}
        </div>
      </section>

      <section id="skills" className="wrap">
        <h2 className="reveal">What I bring to the table.<Underline color="#5A6247" /></h2>
        <div className="skills">{Object.entries(skills).map(([cat, list], i) => (
          <div key={cat} className={`reveal sk sk${i}`}><h3>{cat}</h3>
            <ul>{list.map(s => <li key={s}>{s}</li>)}</ul></div>))}
        </div>
      </section>

      <section id="contact" className="wrap contact">
        <h2 className="reveal">Let's connect.<Underline /></h2>
        <p className="reveal">I'm open to opportunities in product management, business analytics and operations.</p>
        <div className="btns reveal">
          <a className="btn" href={contact.resume} download><Download size={16} /> Download resume</a>
          {links.map(l => <a key={l.label} className="btn ghost" href={l.href} target="_blank" rel="noreferrer"><l.icon size={16} /> {l.label}</a>)}
        </div>
      </section>
      <footer className="wrap foot hand">Adista Nautiyal · {new Date().getFullYear()}</footer>
    </div>
  )
}
