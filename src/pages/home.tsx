import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import energyVideo from "../assets/energy.mp4";
import Nav from "../components/nav";
import "./home.css";

export default function Home() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => setActive(true);
    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded);
  }, []);

  return (
    <>
      <Nav />

      <div className="video-container">
        <video ref={videoRef} id="bgVideo" autoPlay muted playsInline>
          <source src={energyVideo} type="video/mp4" />
          Tu navegador no soporta videos.
        </video>

        <div className={`overlay${active ? " active" : ""}`} />

        <div className={`content${active ? " active" : ""}`}>
          <div className="left-text">
            <h1>
              CONÉCTATE
              <br />
              <span>AL RAYO</span>
            </h1>
            <button className="cta-btn" onClick={() => navigate("/sabores")}>Pruébalo ahora</button>
          </div>
          <div className="right-text">
            <p>
              Una explosión exótica de pitahaya y mango con la descarga de
              energía que tu cuerpo exige.
            </p>
            <strong>Poder natural, rendimiento máximo.</strong>
          </div>
        </div>
      </div>
    </>
  );
}
