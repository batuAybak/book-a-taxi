import { Link } from 'react-router-dom'
const CATEGORIES = [
  { key: 'Standard', blurb: 'Everyday rides for up to 4.' },
  { key: 'XL', blurb: 'More space for up to 6.' },
  { key: 'Premium', blurb: 'A little extra polish.' },
  { key: 'Airport', blurb: 'Stress-free airport runs.' },
  { key: 'Parcel', blurb: 'Small parcel delivery.' },
]
export default function Services() {
  return (
    <section>
      <h1>Services</h1>
      <div className="grid">
        {CATEGORIES.map(svc => (
          <div className="card" key={svc.key}>
            <h3>{svc.key}</h3>
            <p className="help">{svc.blurb}</p>
            <Link className="cta" to={`/book?service=${encodeURIComponent(svc.key)}`}>Book {svc.key}</Link>
          </div>
        ))}
      </div>
    </section>
  )
}
