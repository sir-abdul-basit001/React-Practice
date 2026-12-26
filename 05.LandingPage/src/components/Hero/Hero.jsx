import Arrow from "../../assets/arrow_btn.png"
import Play from "../../assets/play_icon.png"
import Pause from "../../assets/pause_icon.png"
import "./Hero.css"

const Hero = ({
  heroData,
  total,
  slideTime,
  heroCount,
  setHeroCount,
  playStatus,
  setPlayStatus,
}) => {
  return (
    <main className="hero">
      <h1 className="hero-text" key={heroCount}>
        <span>{heroData.text1}</span>
        <span>{heroData.text2}</span>
      </h1>

      <button className="explore">
        Explore the features
        <img src={Arrow} alt="" />
      </button>

      <div className="hero-bottom">
        <div className={playStatus ? "dots paused" : "dots"}>
          {Array.from({ length: total }, (_, index) => (
            <button
              key={index}
              className={index === heroCount ? "dot active" : "dot"}
              onClick={() => setHeroCount(index)}
              aria-label={`Show slide ${index + 1}`}
            >
              <span style={{ animationDuration: `${slideTime}ms` }} />
            </button>
          ))}
        </div>

        <button
          className="hero-play"
          onClick={() => setPlayStatus(!playStatus)}
        >
          <img src={playStatus ? Pause : Play} alt="" />
          {playStatus ? "Pause the video" : "See the video"}
        </button>
      </div>
    </main>
  )
}

export default Hero
