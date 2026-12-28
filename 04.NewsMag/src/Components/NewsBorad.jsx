import { useEffect, useState } from "react"
import NewsItems from "./NewsItems"

const NewsBorad = ({ catagory, country, search }) => {
  const [articals, setArticals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    const fetchNews = async () => {
      setLoading(true)
      setError("")
      setArticals([])

      try {
        const apiKey = import.meta.env.VITE_NEWS_API_KEY

        if (!apiKey) {
          throw new Error("News API key is missing.")
        }

        const params = new URLSearchParams({
          country,
          apiKey,
        })

        if (search) {
          params.set("q", search)
        } else if (catagory !== "general") {
          params.set("category", catagory)
        }

        const response = await fetch(
          `https://newsapi.org/v2/top-headlines?${params}`,
          { signal: controller.signal },
        )

        const data = await response.json()

        if (!response.ok || data.status === "error") {
          throw new Error(data.message || `Request failed: ${response.status}`)
        }

        setArticals(Array.isArray(data.articles) ? data.articles : [])
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("News API error:", err)
          setError(err.message || "Unable to load news.")
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchNews()

    return () => controller.abort()
  }, [catagory, country, search])

  return (
    <main className="container my-4">
      <h1 className="text-center mb-4">
        Latest <span className="badge text-bg-danger">News</span>
      </h1>

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-danger" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading latest news...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger text-center">
          <strong>Unable to load news</strong>
          <p className="mb-0">{error}</p>
        </div>
      )}

      {!loading && !error && articals.length === 0 && (
        <div className="alert alert-secondary text-center">
          No articles found. Try another category or search.
        </div>
      )}

      <div className="row g-4">
        {articals.map((news, index) => (
          <div className="col-12 col-md-6 col-lg-4" key={news.url || index}>
            <NewsItems
              title={news.title}
              description={news.description}
              src={news.urlToImage}
              url={news.url}
            />
          </div>
        ))}
      </div>
    </main>
  )
}

export default NewsBorad
