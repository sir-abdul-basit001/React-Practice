import { useEffect, useState } from "react"
import Errors from "./Errors"
import { MAX_PROMPT_LENGTH } from "../hooks/useImageGenerator"

const styles = [
  { name: "Natural", description: "Realistic details" },
  { name: "Cinematic", description: "Film-like lighting" },
  { name: "Anime", description: "Japanese animation" },
  { name: "Digital Art", description: "Creative illustration" },
  { name: "3D Render", description: "Three-dimensional art" },
]

const PromptForm = ({ studio, promptRef }) => {
  const {
    prompt,
    setPrompt,
    style,
    setStyle,
    loading,
    error,
    setError,
    generate,
  } = studio
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const handleSubmit = (event) => {
    event.preventDefault()
    generate()
  }

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      generate()
    }
  }

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
    } catch {
      setError("Could not copy the prompt. Check your browser permissions.")
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="prompt-section">
        <div className="field-heading">
          <label htmlFor="image-prompt">Your prompt</label>
          <span>
            {prompt.length}/{MAX_PROMPT_LENGTH}
          </span>
        </div>
        <div className="prompt-box">
          <textarea
            id="image-prompt"
            ref={promptRef}
            value={prompt}
            maxLength={MAX_PROMPT_LENGTH}
            onChange={(event) => {
              setPrompt(event.target.value)
              if (error) setError("")
            }}
            onKeyDown={handleKeyDown}
            placeholder="A quiet Japanese street after rainfall, warm lanterns reflecting on wet pavement..."
            disabled={loading}
            required
          />
          <div className="prompt-footer">
            Press Ctrl or Cmd + Enter to generate.
          </div>
        </div>
        <button
          type="button"
          className="text-button"
          onClick={copyPrompt}
          disabled={!prompt.trim()}
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy prompt"}</span>
        </button>
      </div>

      <div className="settings-section">
        <div className="field-heading">
          <span id="style-label">Art direction</span>
          <span>Choose a visual style</span>
        </div>
        <div className="style-grid" role="group" aria-labelledby="style-label">
          {styles.map((item) => (
            <button
              type="button"
              key={item.name}
              className={`style-option ${style === item.name ? "selected" : ""}`}
              onClick={() => setStyle(item.name)}
              disabled={loading}
              aria-pressed={style === item.name}
            >
              <strong>{item.name}</strong>
              <span>{item.description}</span>
            </button>
          ))}
        </div>
      </div>

      <Errors
        error={error}
        onDismiss={() => setError("")}
        onRetry={prompt.trim() && !loading ? generate : undefined}
      />

      <button
        type="submit"
        className="generate-button"
        disabled={loading || !prompt.trim()}
      >
        {loading && <span className="button-spinner" />}
        {loading ? "Generating artwork..." : "Generate image"}
      </button>
      <p className="generation-note">
        Your last 8 images are saved in this browser.
      </p>
    </form>
  )
}

export default PromptForm
