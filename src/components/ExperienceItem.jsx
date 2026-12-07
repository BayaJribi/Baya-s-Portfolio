export default function ExperienceItem({ date, title, company, description, technologies }) {
  return <article><span className="timeline-date">{date}</span><div><h4>{title}</h4><p>{company}</p>{description && <small>{description}</small>}{technologies && <span className="timeline-tech"><strong>Technologies:</strong> {technologies}</span>}</div></article>
}
