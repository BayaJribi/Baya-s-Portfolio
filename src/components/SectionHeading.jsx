export default function SectionHeading({ eyebrow, title, children }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2 dangerouslySetInnerHTML={{ __html: title }} />{children}</div>
}
