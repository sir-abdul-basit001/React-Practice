import "./Errors.css"

const getMessage = (error) => {
  if (/failed to fetch|network/i.test(error))
    return "We couldn't reach the server. Check your connection and try again."
  if (/429|rate limit|quota/i.test(error))
    return "The image limit has been reached. Wait a while, then try again."
  return error
}

const Errors = ({ error, onDismiss, onRetry }) => {
  if (!error) return null

  return (
    <div className="error-toast" role="alert">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 3 2 21h20L12 3Zm0 6v5m0 3.5v.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <div>
        <strong>Something went wrong</strong>
        <p>{getMessage(error)}</p>
        <div className="error-actions">
          {onRetry && (
            <button type="button" onClick={onRetry}>
              Generate again
            </button>
          )}
          <button type="button" onClick={onDismiss}>
            Dismiss
          </button>
        </div>
      </div>
    </div>
  )
}

export default Errors
