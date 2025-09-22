import "./Navbar.css"

import Globe from "../icons/Globe"

export default function Navbar() {
  return (
    <header>
      <nav className="navbar">
        <Globe className="navbar-icon" />
        <span className="navbar-text">my travel journey</span>
      </nav>
    </header>
  )
}
