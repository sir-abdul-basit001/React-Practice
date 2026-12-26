const WORKER_URL = import.meta.env.VITE_IMAGE_WORKER_URL?.replace(/\/+$/, "")

export async function generateImage(prompt, steps = 4) {
  if (!WORKER_URL) {
    throw new Error("Worker URL is missing from .env")
  }

  const response = await fetch(`${WORKER_URL}/api/images/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt, steps }),
  })

  const data = await response.json()

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Image generation failed.")
  }

  if (!data.imageUrl) {
    throw new Error("The AI model returned no image.")
  }

  return data.imageUrl
}

export async function downloadImage(imageUrl) {
  if (!imageUrl) {
    throw new Error("No image available to download.")
  }

  const response = await fetch(imageUrl)

  if (!response.ok) {
    throw new Error("Failed to download the generated image.")
  }

  const blob = await response.blob()
  const objectUrl = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = objectUrl
  link.download = `ARTGEN-by-Abdul-Basit-${Date.now()}.jpg`

  document.body.appendChild(link)
  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
}
