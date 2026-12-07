import SectionHeading from './SectionHeading.jsx'
import TechnologyCard from './TechnologyCard.jsx'
import { skillGroups } from './portfolioData.js'

export default function StackSection() {
  return <section id="stack" className="section-wrap stack-section"><SectionHeading eyebrow="03 / Toolkit" title={'Tools I use to<br /><em>make things work.</em>'} /><div className="skill-grid">{skillGroups.map(([title, skills]) => <div className="skill-group" key={title}><h3>{title}</h3><div className="skill-tags">{skills.map((skill) => <TechnologyCard key={skill} name={skill} />)}</div></div>)}</div></section>
}
