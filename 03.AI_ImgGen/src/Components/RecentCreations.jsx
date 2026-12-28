import { useState } from "react"

const RecentCreations = ({ studio }) => {
  const { history, current, select, clearHistory } = studio
  const [confirming, setConfirming] = useState(false)

  const handleClear = () => {
    if (confirming) clearHistory()
    setConfirming(!confirming)
  }

  return (
    <section className="recent-section" id="recent">
      <div className="gallery-heading">
        <h3>Recent creations</h3>
        {history.length > 0 && (
          <button
            type="button"
            className="text-button"
            onClick={handleClear}
            onBlur={() => setConfirming(false)}
          >
            {confirming ? "Select again to delete all" : "Clear history"}
          </button>
        )}
      </div>

      {history.length > 0 ? (
        <div className="history-grid">
          {history.map((item, index) => (
            <button
              type="button"
              className={`history-image ${current?.id === item.id ? "current" : ""}`}
              key={item.id}
              onClick={() => select(item)}
              aria-label={`View creation ${index + 1}: ${item.prompt}`}
            >
              <img src={item.url} alt="" />
              <span className="history-overlay">View image</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-history">
          <strong>No creations yet</strong>
          <p>Your generated images will appear here.</p>
        </div>
      )}
      <p className="history-note">
        Images stay in this browser after a refresh. Clearing site data removes
        them.
      </p>
    </section>
  )
}

export default RecentCreations
