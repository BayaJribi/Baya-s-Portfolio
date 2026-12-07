import SectionHeading from './SectionHeading.jsx'
import ExperienceItem from './ExperienceItem.jsx'
import { education } from './portfolioData.js'

export default function EducationSection() {
  return <section id="education" className="section-wrap academic-section"><SectionHeading eyebrow="01 / Academic Studies" title={'Where the<br /><em>foundation was built.</em>'} /><div className="timeline">{education.map((item) => <ExperienceItem key={`${item[0]}-${item[1]}`} date={item[0]} title={item[1]} company={item[2]} description={item[3]} technologies={item[4]} />)}</div></section>
}
