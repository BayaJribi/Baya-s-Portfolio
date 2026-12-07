import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import ContactSection from './components/ContactSection.jsx'
import EducationSection from './components/EducationSection.jsx'
import InternshipsSection from './components/InternshipsSection.jsx'
import HeroSection from './components/HeroSection.jsx'
import Navigation from './components/Navigation.jsx'
import SocialLinks from './components/SocialLinks.jsx'
import StackSection from './components/StackSection.jsx'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('.section-wrap')
    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return <div className="site-shell">
    <div className="hud-frame" aria-hidden="true"><span className="hud-notch hud-notch-top" /><span className="hud-notch hud-notch-right" /><span className="hud-notch hud-notch-bottom" /><span className="hud-notch hud-notch-left" /></div>
    <Navigation menuOpen={menuOpen} closeMenu={() => setMenuOpen(false)} />
    <button className="menu-toggle" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
    <main>
      <HeroSection />
      <EducationSection />
      <InternshipsSection />
      <StackSection />
      <ContactSection />
      <footer><span>© 2026 Baya Jribi</span><span>Designed & built with React</span><SocialLinks /></footer>
    </main>
  </div>
}

export default App
