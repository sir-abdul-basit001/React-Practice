const WORKER_URL = import.meta.env.VITE_IMAGE_WORKER_URL?.replace(/\/+$/, "")

export async function generateImage(prompt, steps = 4) {
  if (!WORKER_URL) {
    throw new Error("Worker URL is missing. Check your frontend .env file.")
  }

  if (!prompt?.trim()) {
    throw new Error("Please enter an image prompt.")
  }

  const response = await fetch(`${WORKER_URL}/api/images/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt: prompt.trim(),
      steps,
    }),
  })

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error("The image server returned an invalid response.")
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Image generation failed.")
  }

  if (!data.imageUrl) {
    throw new Error("The AI model returned no image.")
  }

  return data.imageUrl
}
