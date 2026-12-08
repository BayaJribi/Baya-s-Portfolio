import { ArrowUpRight, ChevronRight } from 'lucide-react'
import portraitUrl from '../assets/Me.png'

const facts = [['Based in', 'Sfax, Tunisia'], ['Focus', 'Software development'], ['Languages', 'Arabic (native) · French & English (intermediate)'], ['Email', 'bayajribi@gmail.com'], ['Status', 'Open to work']]

export default function HeroSection() {
  return <section id="top" className="hero section-wrap">
    <div className="hero-main">
      <div className="hero-copy"><p className="kicker">JUNIOR SOFTWARE ENGINEER / SFAX, TN</p><h1>Built with<br /><em>precision.</em></h1><p className="hero-description">I’m Baya, a young computer science engineer passionate about software development, looking for a Junior Software Engineer opportunity to develop my skills and contribute to innovative projects.</p><div className="facts">{facts.map(([label, value]) => <div key={label}><span>{label}</span><strong className={label === 'Status' ? 'green-text' : ''}>{value}</strong></div>)}</div></div>
      <div className="hero-art"><div className="portrait-frame"><img src={portraitUrl} alt="Baya Jribi" /></div><div className="hero-actions hero-photo-actions"><a className="button primary" href="#contact">Let’s work together <ArrowUpRight size={18} /></a><a className="text-link" href="#internships">Explore my work <ChevronRight size={17} /></a></div><span className="art-note"><b>Passionate about software</b></span></div>
          </div>
    <div className="scroll-cue">Scroll to explore <span /></div>
  </section>
}
