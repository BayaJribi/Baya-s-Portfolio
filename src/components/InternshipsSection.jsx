import SectionHeading from './SectionHeading.jsx'
import ExperienceItem from './ExperienceItem.jsx'
import { internships } from './portfolioData.js'

export default function InternshipsSection() {
  return <section id="internships" className="section-wrap dark-section"><SectionHeading eyebrow="02 / Internships" title={'Learning by<br /><em>doing the work.</em>'} /><div className="timeline">{internships.map((item) => <ExperienceItem key={`${item[0]}-${item[1]}`} date={item[0]} title={item[1]} company={item[2]} description={item[3]} technologies={item[4]} />)}</div></section>
}
