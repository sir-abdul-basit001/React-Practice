const CREATOR_NAME = "Abdul Basit"
const BRAND_NAME = "ARTGEN"

export async function downloadImage(imageUrl) {
  if (!imageUrl) {
    throw new Error("No image available to download.")
  }

  let objectUrl

  try {
    const response = await fetch(imageUrl)

    if (!response.ok) {
      throw new Error("Failed to download the generated image.")
    }

    const blob = await response.blob()
    const original = new Image()
    const sourceUrl = URL.createObjectURL(blob)

    try {
      await new Promise((resolve, reject) => {
        original.onload = resolve
        original.onerror = () => {
          reject(new Error("Could not load the generated image."))
        }
        original.src = sourceUrl
      })

      const canvas = document.createElement("canvas")
      const context = canvas.getContext("2d")

      if (!context) {
        throw new Error("Your browser could not prepare the download.")
      }

      canvas.width = original.naturalWidth
      canvas.height = original.naturalHeight

      context.drawImage(original, 0, 0)

      const scale = Math.max(canvas.width / 1024, 0.7)
      const padding = 16 * scale
      const fontSize = Math.max(15 * scale, 12)
      const watermark = `${BRAND_NAME} | Created by ${CREATOR_NAME}`

      context.font = `600 ${fontSize}px Arial, sans-serif`

      const textWidth = context.measureText(watermark).width
      const boxWidth = textWidth + padding * 2
      const boxHeight = fontSize + padding * 1.5

      const x = canvas.width - boxWidth - padding
      const y = canvas.height - boxHeight - padding
      const radius = 8 * scale

      context.fillStyle = "rgba(12, 18, 15, 0.72)"
      context.beginPath()
      context.roundRect(x, y, boxWidth, boxHeight, radius)
      context.fill()

      context.fillStyle = "#ffffff"
      context.textBaseline = "middle"
      context.fillText(watermark, x + padding, y + boxHeight / 2)

      const downloadBlob = await new Promise((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) {
              resolve(result)
            } else {
              reject(new Error("Could not prepare the image file."))
            }
          },
          "image/jpeg",
          0.95,
        )
      })

      objectUrl = URL.createObjectURL(downloadBlob)

      const link = document.createElement("a")
      link.href = objectUrl
      link.download = `artgen-${CREATOR_NAME.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}.jpg`

      document.body.appendChild(link)
      link.click()
      link.remove()
    } finally {
      original.src = ""
      URL.revokeObjectURL(sourceUrl)
    }
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? error.message
        : "Unable to download the generated image.",
      { cause: error },
    )
  } finally {
    if (objectUrl) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
    }
  }
}
