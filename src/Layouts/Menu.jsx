import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg';

function Menu() {
  return (
    <nav className="menu-nav">
      <ul>
        <img src={logo} alt="logo cencosud" className="logo"/>
        <li>
          <Link to="/">Login</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Menu