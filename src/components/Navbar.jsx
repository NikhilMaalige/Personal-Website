import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navRef = useRef(null)

  const isActive = (path) => location.pathname === path

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" onClick={closeMenu}>Nikhil Maalige</Link>
        </div>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><Link to="/" className={isActive('/') ? 'active' : ''} onClick={closeMenu}>Home</Link></li>
          <li><Link to="/about" className={isActive('/about') ? 'active' : ''} onClick={closeMenu}>About Me</Link></li>
          <li><Link to="/career-interest" className={isActive('/career-interest') ? 'active' : ''} onClick={closeMenu}>Career Interest</Link></li>
          <li><Link to="/engineering-projects" className={isActive('/engineering-projects') ? 'active' : ''} onClick={closeMenu}>Engineering Projects</Link></li>
          <li><Link to="/competitions" className={isActive('/competitions') ? 'active' : ''} onClick={closeMenu}>Competitions</Link></li>
          <li><Link to="/knowledge-skills" className={isActive('/knowledge-skills') ? 'active' : ''} onClick={closeMenu}>Knowledge/Skills</Link></li>
          <li><Link to="/education" className={isActive('/education') ? 'active' : ''} onClick={closeMenu}>Education</Link></li>
          <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={closeMenu}>Contact & Links</Link></li>
        </ul>
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

