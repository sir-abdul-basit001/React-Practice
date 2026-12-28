import { useState } from "react"

const Navbar = ({ setCatagory, setCountry, onSearch }) => {
  const [searchValue, setSearchValue] = useState("")

  const categories = [
    "general",
    "technology",
    "business",
    "health",
    "science",
    "sports",
    "entertainment",
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch(searchValue.trim())
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a
          className="navbar-brand"
          href="/"
          onClick={() => setCatagory("general")}
        >
          <span className="badge text-bg-danger fs-4">News Mag</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {categories.map((category) => (
              <li className="nav-item" key={category}>
                <button
                  className="nav-link text-capitalize"
                  type="button"
                  onClick={() => setCatagory(category)}
                >
                  {category}
                </button>
              </li>
            ))}

            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Countries
              </button>

              <ul className="dropdown-menu">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setCountry("pk")}
                  >
                    Pakistan
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setCountry("us")}
                  >
                    United States
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => setCountry("gb")}
                  >
                    United Kingdom
                  </button>
                </li>
              </ul>
            </li>
          </ul>

          <form className="d-flex" role="search" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search news..."
              aria-label="Search news"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />

            <button className="btn btn-outline-danger" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
