import { useEffect, useState } from "react"
import Background from "./components/Backgraound/Background"
import Navbar from "./components/Navbar/Navbar"
import Hero from "./components/Hero/Hero"

const heroData = [
  { text1: "Dive into", text2: "what you love" },
  { text1: "Indulge", text2: "your passions" },
  { text1: "Give in to", text2: "your passions" },
]

const SLIDE_TIME = 5000

const App = () => {
  const [heroCount, setHeroCount] = useState(0)
  const [playStatus, setPlayStatus] = useState(false)

  // Restarts the timer after each slide change and stops it while the video plays
  useEffect(() => {
    if (playStatus) return
    const timer = setTimeout(() => {
      setHeroCount((count) => (count + 1) % heroData.length)
    }, SLIDE_TIME)
    return () => clearTimeout(timer)
  }, [heroCount, playStatus])

  return (
    <div className="page" id="home">
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar />
      <Hero
        heroData={heroData[heroCount]}
        total={heroData.length}
        slideTime={SLIDE_TIME}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
        setPlayStatus={setPlayStatus}
      />
    </div>
  )
}

export default App
