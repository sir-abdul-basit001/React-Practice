import { useEffect, useRef } from "react"
import "./ImageGenerator.css"
import TopBar from "./TopBar"
import PromptForm from "./PromptForm"
import PreviewCanvas from "./PreviewCanvas"
import RecentCreations from "./RecentCreations"
import { useImageGenerator } from "../hooks/useImageGenerator"

const CREATOR_NAME = "Abdul Basit"

const ImageGenerator = () => {
  const studio = useImageGenerator()
  const previewRef = useRef(null)
  const promptRef = useRef(null)

  useEffect(() => {
    if (!studio.loading || !window.matchMedia("(max-width: 1150px)").matches)
      return
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    previewRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
    })
  }, [studio.loading])

  const reusePrompt = () => {
    studio.setPrompt(studio.current.prompt)
    studio.setStyle(studio.current.style)
    promptRef.current?.focus()
  }

  return (
    <div className="studio">
      <TopBar />
      <main className="workspace">
        <section className="editor-panel" id="generate">
          <h1>Create an image</h1>
          <PromptForm studio={studio} promptRef={promptRef} />
        </section>

        <section className="preview-panel" ref={previewRef}>
          <PreviewCanvas studio={studio} onReuse={reusePrompt} />
          <RecentCreations studio={studio} />
        </section>
      </main>
      <footer className="studio-footer">
        Created by {CREATOR_NAME} · Powered by Cloudflare Workers AI
      </footer>
    </div>
  )
}

export default ImageGenerator
