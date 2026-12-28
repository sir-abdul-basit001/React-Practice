import Default from "../assets/Default.jpg"

const NewsItems = ({ title, description, src, url }) => {
  return (
    <article className="card h-100 shadow-sm border-0">
      <img
        src={src || Default}
        className="card-img-top"
        alt={title || "News article"}
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = Default
        }}
        style={{
          height: "210px",
          objectFit: "cover",
        }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title || "Untitled article"}</h5>

        <p className="card-text">
          {description || "Visit the full article to read more."}
        </p>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-danger mt-auto align-self-start"
          >
            Read More
          </a>
        )}
      </div>
    </article>
  )
}

export default NewsItems
