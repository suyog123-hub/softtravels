export default function SectionTitle({ badge, prefix, highlight }) {
  return (
    <div className="container section-title" data-aos="fade-up">
      <h2>{badge}</h2>
      <div>
        <span>{prefix}</span> <span className="description-title">{highlight}</span>
      </div>
    </div>
  )
}
