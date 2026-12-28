import Default from "../assets/FavIcon.jpg"

const PreviewCanvas = ({ studio, onReuse }) => {
  const { current, loading, downloading, download } = studio

  return (
    <>
      <div className="preview-heading">
        <h2>Your artwork</h2>
        <span className="canvas-status">
          {loading ? "Processing" : current ? "Generated" : "Empty"}
        </span>
      </div>

      <div className="image-canvas">
        {loading ? (
          <div className="canvas-message" role="status">
            <div className="loading-ring" />
            <h3>Creating your image</h3>
            <p>FLUX.1 Schnell is processing your prompt.</p>
          </div>
        ) : current ? (
          <img
            src={current.url}
            alt={current.prompt}
            className="generated-image"
          />
        ) : (
          <div className="canvas-message">
            <img src={Default} alt="" className="empty-artwork" />
            <h3>Nothing here yet.</h3>
            <p>Write a prompt and select Generate image to see it here.</p>
          </div>
        )}
      </div>

      <div className="preview-bottom">
        <div>
          <strong>{current ? "Generated artwork" : "Preview area"}</strong>
          <span>
            {current
              ? `Created with ${current.style} style`
              : "Your results will appear here"}
          </span>
        </div>
        {current && (
          <div className="preview-actions">
            <button
              type="button"
              className="text-button"
              onClick={onReuse}
              disabled={loading}
            >
              Use again
            </button>
            <button
              type="button"
              className="download-button"
              onClick={download}
              disabled={downloading}
            >
              {downloading ? "Preparing..." : "Download"}
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default PreviewCanvas
