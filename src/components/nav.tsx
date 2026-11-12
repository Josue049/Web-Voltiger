import { Link } from 'react-router-dom'
import logo from '../assets/logo.webp'

export default function Nav() {
  return (
    <nav>
      <div className="logo">
        <img src={logo} alt="VOLTIGER Logo" />
      </div>

      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/sabores">Sabores</Link>
        </li>

        <li>
          <Link to="/comunidad">Comunidad</Link>
        </li>
      </ul>
    </nav>
  )
}