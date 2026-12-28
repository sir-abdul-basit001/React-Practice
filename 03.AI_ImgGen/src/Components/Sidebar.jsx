import { useEffect, useState } from "react"

const links = [
  { href: "#generate", symbol: "✳", label: "Generate" },
  { href: "#recent", symbol: "▦", label: "Recent creations" },
]

const Sidebar = ({ creator }) => {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener("hashchange", update)
    return () => window.removeEventListener("hashchange", update)
  }, [])

  const activeHref = hash === "#recent" ? "#recent" : "#generate"

  return (
    <aside className="sidebar">
      <a href="#generate" className="brand" aria-label="ARTGEN home">
        <span className="brand-icon">A.</span>
        <span className="brand-name">
          ART<span>GEN</span>
        </span>
      </a>
      <div className="sidebar-section">
        <span className="sidebar-label">WORKSPACE</span>
        <nav className="side-navigation">
          {links.map(({ href, symbol, label }) => (
            <a
              key={href}
              href={href}
              className={`nav-item ${activeHref === href ? "active" : ""}`}
              aria-current={activeHref === href ? "location" : undefined}
            >
              <span className="nav-symbol" aria-hidden="true">
                {symbol}
              </span>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-avatar">A</div>
        <div className="sidebar-user">
          <strong>{creator}</strong>
          <span>Creator of ARTGEN</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
