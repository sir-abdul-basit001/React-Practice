# ARTGEN

An AI image generator studio built with React. It creates images with FLUX.1 Schnell on Cloudflare Workers AI.

## Features

- Five visual styles
- Image download
- Last 8 images saved in the browser with IndexedDB
- Prompt copy and reuse
- Ctrl or Cmd + Enter to generate
- Responsive layout

## Run locally

```bash
npm install
npm run dev
```

The app needs its image generation endpoint running.

## Structure

```
src/
  components/   ImageGenerator, Sidebar, PromptForm, PreviewCanvas, RecentCreations
  hooks/        useImageGenerator
  utils/        generateImage, downloadImage, historyStore
```

## Author

Abdul Basit
