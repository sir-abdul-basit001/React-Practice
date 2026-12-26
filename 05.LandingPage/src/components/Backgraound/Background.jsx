import "./Backgraound.css"
import video from "../../assets/video1.mp4"
import image1 from "../../assets/image1.png"
import image2 from "../../assets/image2.png"
import image3 from "../../assets/image3.png"

const images = [image1, image2, image3]

const Background = ({ playStatus, heroCount }) => {
  return (
    <div className="backdrop" aria-hidden="true">
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt=""
          className={index === heroCount ? "background active" : "background"}
        />
      ))}
      {playStatus && (
        <video className="background active" autoPlay loop muted playsInline>
          <source src={video} type="video/mp4" />
        </video>
      )}
    </div>
  )
}

export default Background
