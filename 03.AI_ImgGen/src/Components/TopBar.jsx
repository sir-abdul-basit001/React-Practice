const TopBar = () => (
  <header className="topbar">
    <a href="#generate" className="brand" aria-label="ARTGEN home">
      <span className="brand-icon">A.</span>
      ARTGEN
    </a>
    <nav className="top-navigation">
      <a href="#generate">Generate</a>
      <a href="#recent">Recent creations</a>
    </nav>
    <span className="model-tag">FLUX.1 Schnell</span>
  </header>
)

export default TopBar
