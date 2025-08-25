import { Link } from 'react-router-dom'
export default function Home() {
  return (
    <section className="hero">
      <h1>Ride now. No fuss.</h1>
      <p>Fast, reliable taxis—whether it's a quick hop across town or a run to the airport.</p>
      <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
        <Link to="/book" className="cta">Book a Ride</Link>
        <Link to="/services" className="btn">See Services</Link>
      </div>
      <div style={{ marginTop: '2rem' }} className="grid">
        <div className="card"><h3>Upfront Pricing</h3><p className="help">Know the estimate before you go.</p></div>
        <div className="card"><h3>Local Pros</h3><p className="help">Shortcuts > satellites.</p></div>
        <div className="card"><h3>24/7 Support</h3><p className="help">Real help when you need it.</p></div>
      </div>
    </section>
  )
}
