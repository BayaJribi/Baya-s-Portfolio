import SocialLinks from './SocialLinks.jsx'
import { navItems } from './portfolioData.js'

export default function Navigation({ menuOpen, closeMenu }) {
  return <header className={menuOpen ? 'navbar open' : 'navbar'}>
    <a className="brand" href="#top" onClick={closeMenu}><span>BJ</span><strong>Baya Jribi</strong></a>
    <nav>{navItems.map(([id, label], index) => <a key={id} href={`#${id}`} onClick={closeMenu}><span className="nav-number">0{index + 1}</span>{label}</a>)}</nav>
    <div className="nav-meta"><span className="available"><i /> Available for opportunities</span><SocialLinks /></div>
  </header>
}
