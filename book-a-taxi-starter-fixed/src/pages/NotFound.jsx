import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p>That page took a wrong turn.</p>
      <Link className="cta" to="/">Go Home</Link>
    </section>
  )
}
