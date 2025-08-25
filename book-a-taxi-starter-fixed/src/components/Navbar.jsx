import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.svg'
const linkClass = ({ isActive }) => (isActive ? 'active' : undefined)
export default function Navbar() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <img src={logo} alt="Book_A_Taxi logo" />
          <span>Book_A_Taxi</span>
        </div>
        <div className="menu">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <NavLink to="/book" className={linkClass}>Book a Ride</NavLink>
        </div>
      </div>
    </nav>
  )
}
