import { useState } from "react"
import "./ImageGenerator.css"
import Default from "../assets/FavIcon.jpg"
import { generateImage as generateImageRequest } from "../utils/generateImage"
import { downloadImage as downloadImageFile } from "../utils/downloadImage"

const MAX_PROMPT_LENGTH = 2048
const STEPS = 4
const CREATOR_NAME = "Abdul Basit"

const styles = [
  { name: "Natural", description: "Realistic details" },
  { name: "Cinematic", description: "Film-like lighting" },
  { name: "Anime", description: "Japanese animation" },
  { name: "Digital Art", description: "Creative illustration" },
  { name: "3D Render", description: "Three-dimensional art" },
]

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState("")
  const [image, setImage] = useState("")
  const [history, setHistory] = useState([])
  const [style, setStyle] = useState("Natural")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [downloading, setDownloading] = useState(false)

  const remainingCharacters = MAX_PROMPT_LENGTH - prompt.length

  const generateImage = async (event) => {
    event.preventDefault()

    if (!prompt.trim() || loading) return

    const enhancedPrompt =
      style === "Natural"
        ? prompt.trim()
        : `${prompt.trim()}, ${style} art style`

    if (enhancedPrompt.length > MAX_PROMPT_LENGTH) {
      setError("Your prompt is too long after adding the selected style.")
      return
    }

    setLoading(true)
    setError("")

    try {
      const imageUrl = await generateImageRequest(enhancedPrompt, STEPS)

      setImage(imageUrl)

      setHistory((previous) =>
        [imageUrl, ...previous.filter((item) => item !== imageUrl)].slice(0, 8),
      )
    } catch (err) {
      setError(
        err.message || "Something went wrong while generating your image.",
      )
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async () => {
    if (!image || downloading) return

    setDownloading(true)
    setError("")

    try {
      await downloadImageFile(image)
    } catch (err) {
      setError(err.message || "Unable to download this image.")
    } finally {
      setDownloading(false)
    }
  }

  const clearHistory = () => setHistory([])

  const selectHistoryImage = (selectedImage) => {
    setImage(selectedImage)
    setError("")
  }

  const copyPrompt = async () => {
    if (!prompt.trim()) return

    try {
      await navigator.clipboard.writeText(prompt)
    } catch {
      setError("Could not copy the prompt. Check your browser permissions.")
    }
  }

  return (
    <div className="studio-page">
      <div className="studio">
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
              <a href="#generate" className="nav-item active">
                <span className="nav-symbol">✳</span>
                Generate
              </a>

              <a href="#recent" className="nav-item">
                <span className="nav-symbol">▦</span>
                Recent creations
              </a>
            </nav>
          </div>

          <div className="sidebar-model">
            <span className="model-indicator" />
            <div>
              <strong>FLUX.1 Schnell</strong>
              <span>Image generation model</span>
            </div>
          </div>

          <div className="sidebar-bottom">
            <div className="sidebar-avatar">A</div>
            <div className="sidebar-user">
              <strong>{CREATOR_NAME}</strong>
              <span>Creator of ARTGEN</span>
            </div>
          </div>
        </aside>

        <main className="main-workspace">
          <header className="topbar">
            <div className="breadcrumb">
              Studio <span>/</span> <strong>Image generator</strong>
            </div>

            <div className="topbar-right">
              <span className="model-tag">
                <span />
                FLUX.1 Schnell
              </span>
            </div>
          </header>

          <div className="workspace-content">
            <section className="editor-panel" id="generate">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">YOUR CREATIVE WORKSPACE</span>
                  <h1>Bring your ideas to life.</h1>
                  <p>
                    Describe what you imagine. Let AI turn your words into
                    artwork.
                  </p>
                </div>

                <div className="heading-mark">01</div>
              </div>

              <form onSubmit={generateImage}>
                <div className="prompt-section">
                  <div className="field-heading">
                    <label htmlFor="image-prompt">Your prompt</label>
                    <span className="character-count">
                      {prompt.length}/{MAX_PROMPT_LENGTH}
                    </span>
                  </div>

                  <div className="prompt-box">
                    <textarea
                      id="image-prompt"
                      value={prompt}
                      maxLength={MAX_PROMPT_LENGTH}
                      onChange={(event) => {
                        setPrompt(event.target.value)
                        if (error) setError("")
                      }}
                      placeholder="A quiet Japanese street after rainfall, warm lanterns reflecting on wet pavement, cinematic atmosphere, intricate architectural details..."
                      disabled={loading}
                      required
                    />

                    <div className="prompt-footer">
                      <span>Describe the scene, lighting and details.</span>
                      <span>{remainingCharacters} characters left</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="clear-history"
                    onClick={copyPrompt}
                    disabled={!prompt.trim()}
                  >
                    Copy prompt
                  </button>
                </div>

                <div className="settings-section">
                  <div className="field-heading">
                    <label>Art direction</label>
                    <span>Choose a visual style</span>
                  </div>

                  <div className="style-grid">
                    {styles.map((item, index) => (
                      <button
                        type="button"
                        key={item.name}
                        className={`style-option ${
                          style === item.name ? "selected" : ""
                        }`}
                        onClick={() => setStyle(item.name)}
                        disabled={loading}
                        aria-pressed={style === item.name}
                      >
                        <span className="style-index">0{index + 1}</span>
                        <strong>{item.name}</strong>
                        <span className="style-description">
                          {item.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="generation-info">
                  <div>
                    <span className="info-label">MODEL</span>
                    <strong>FLUX.1 Schnell</strong>
                  </div>

                  <div>
                    <span className="info-label">INFERENCE STEPS</span>
                    <strong>{STEPS}</strong>
                  </div>

                  <div>
                    <span className="info-label">INPUT</span>
                    <strong>Text prompt</strong>
                  </div>
                </div>

                {error && (
                  <div className="error-message" role="alert">
                    <span>!</span>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="generate-button"
                  disabled={loading || !prompt.trim()}
                >
                  {loading ? (
                    <>
                      <span className="button-spinner" />
                      Generating artwork...
                    </>
                  ) : (
                    <>
                      Generate image
                      <span className="generate-arrow">↗</span>
                    </>
                  )}
                </button>

                <p className="generation-note">
                  Generated images are available in your current session.
                </p>
              </form>
            </section>

            <section className="preview-panel">
              <div className="preview-heading">
                <div>
                  <span className="eyebrow">OUTPUT CANVAS</span>
                  <h2>Your artwork</h2>
                </div>

                <span className="canvas-status">
                  {loading ? "PROCESSING" : image ? "GENERATED" : "EMPTY"}
                </span>
              </div>

              <div className={`image-canvas ${loading ? "is-loading" : ""}`}>
                {loading ? (
                  <div className="loading-state">
                    <div className="loading-ring" />
                    <h3>Creating your image</h3>
                    <p>FLUX.1 Schnell is processing your prompt.</p>
                  </div>
                ) : image ? (
                  <img
                    src={image}
                    alt="AI-generated artwork"
                    className="generated-image"
                  />
                ) : (
                  <div className="canvas-empty">
                    <img src={Default} alt="" className="empty-artwork" />
                    <span className="empty-overline">YOUR CANVAS</span>
                    <h3>Nothing here yet.</h3>
                    <p>
                      Your generated artwork will appear here after you create
                      your first image.
                    </p>
                  </div>
                )}
              </div>

              <div className="preview-bottom">
                <div>
                  <strong>
                    {image ? "Generated artwork" : "Preview area"}
                  </strong>
                  <span>
                    {image
                      ? `Created with ${style} style`
                      : "Your results will appear here"}
                  </span>
                </div>

                {image && (
                  <button
                    type="button"
                    className="download-button"
                    onClick={handleDownload}
                    disabled={downloading}
                  >
                    <span>↓</span>
                    {downloading ? "Preparing..." : "Download"}
                  </button>
                )}
              </div>

              <section className="recent-section" id="recent">
                <div className="gallery-heading">
                  <div>
                    <span className="eyebrow">YOUR SESSION</span>
                    <h3>Recent creations</h3>
                  </div>

                  {history.length > 0 && (
                    <button
                      type="button"
                      className="clear-history"
                      onClick={clearHistory}
                    >
                      Clear history
                    </button>
                  )}
                </div>

                {history.length > 0 ? (
                  <div className="history-grid">
                    {history.map((item, index) => (
                      <button
                        type="button"
                        className={`history-image ${
                          image === item ? "current" : ""
                        }`}
                        key={`${index}-${item.slice(0, 30)}`}
                        onClick={() => selectHistoryImage(item)}
                        aria-label={`View previous creation ${index + 1}`}
                      >
                        <img
                          src={item}
                          alt={`Previous creation ${index + 1}`}
                        />
                        <span className="history-overlay">View image ↗</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="empty-history">
                    <span className="history-empty-symbol">▦</span>
                    <div>
                      <strong>No creations yet</strong>
                      <p>Your generated images will appear here.</p>
                    </div>
                  </div>
                )}

                <p className="history-note">
                  Recent creations are kept in memory while this page remains
                  open. They are not saved to an account or database.
                </p>
              </section>
            </section>
          </div>

          <footer className="studio-footer">
            <span>ARTGEN STUDIO</span>
            <span>
              Created by {CREATOR_NAME} · Powered by Cloudflare Workers AI
            </span>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default ImageGenerator
