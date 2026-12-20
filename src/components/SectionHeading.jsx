export default function SectionHeading({ title, id }) {
  return (
    <h2 className="section-title reveal" id={id}>
      {title}
    </h2>
  )
}
