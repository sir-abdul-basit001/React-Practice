import { useState } from "react"
import "./Navbar.css"

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        AbdulBasit
      </a>
      <button
        className={open ? "menu-btn open" : "menu-btn"}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <span />
        <span />
      </button>
      <ul className={open ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={close}>
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a href="#contact" className="nav-contact" onClick={close}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
