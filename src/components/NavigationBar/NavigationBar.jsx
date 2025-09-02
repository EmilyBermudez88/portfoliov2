import { NavLink } from "react-router";
import "./NavigationBar.scss";

const NavigationBar = () => {
  return (
    <nav className="nav-bar">
      <NavLink className="nav-link" to="/">Home</NavLink>
      <NavLink className="nav-link" to="/about">About</NavLink>
      <NavLink className="nav-link" to="/projects">Projects</NavLink>
      <NavLink className="nav-link" to="/contact">Contact</NavLink>
    </nav>
  )
}

export default NavigationBar;