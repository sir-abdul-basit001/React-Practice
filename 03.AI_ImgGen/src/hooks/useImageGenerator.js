import { useEffect, useState } from "react"
import { generateImage } from "../utils/generateImage"
import { downloadImage } from "../utils/downloadImage"
import { loadHistory, saveHistory, toStorableUrl } from "../utils/historyStore"

export const MAX_PROMPT_LENGTH = 2048
const STEPS = 4
const HISTORY_LIMIT = 8

export const useImageGenerator = () => {
  const [prompt, setPrompt] = useState("")
  const [style, setStyle] = useState("Natural")
  const [current, setCurrent] = useState(null)
  const [history, setHistory] = useState([])
  const [historyReady, setHistoryReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    let active = true

    loadHistory()
      .then((saved) => {
        if (!active) return
        setHistory((previous) =>
          [...previous, ...saved].slice(0, HISTORY_LIMIT),
        )
        setCurrent((previous) => previous ?? saved[0] ?? null)
        setHistoryReady(true)
      })
      .catch(() => active && setError("Saved images could not be loaded."))

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!historyReady) return
    saveHistory(history).catch(() =>
      setError(
        "Your browser could not save this image. Download it to keep it.",
      ),
    )
  }, [history, historyReady])

  const generate = async () => {
    const text = prompt.trim()
    if (!text || loading) return

    const fullPrompt =
      style === "Natural" ? text : `${text}, ${style} art style`

    if (fullPrompt.length > MAX_PROMPT_LENGTH) {
      setError(
        "Your prompt is too long with this style. Shorten it and try again.",
      )
      return
    }

    setLoading(true)
    setError("")

    try {
      const url = await toStorableUrl(await generateImage(fullPrompt, STEPS))
      const creation = { id: crypto.randomUUID(), url, prompt: text, style }
      setCurrent(creation)
      setHistory((previous) => [creation, ...previous].slice(0, HISTORY_LIMIT))
    } catch (err) {
      setError(err.message || "Your image was not generated. Try again.")
    } finally {
      setLoading(false)
    }
  }

  const download = async () => {
    if (!current || downloading) return
    setDownloading(true)
    setError("")

    try {
      await downloadImage(current.url)
    } catch (err) {
      setError(err.message || "Unable to download this image.")
    } finally {
      setDownloading(false)
    }
  }

  const select = (creation) => {
    setCurrent(creation)
    setError("")
  }

  return {
    prompt,
    setPrompt,
    style,
    setStyle,
    current,
    history,
    loading,
    downloading,
    error,
    setError,
    generate,
    download,
    select,
    clearHistory: () => setHistory([]),
  }
}
