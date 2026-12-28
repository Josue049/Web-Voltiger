import { useEffect, useRef } from "react";

import "./sabores.css";

import jungleVideo from "../assets/jungle.mp4";
import lata1Img from "../assets/lata1.png";
import lata2Img from "../assets/lata2.png";
import lata3Img from "../assets/lata3.png";
import Nav from "../components/nav";

export default function Sabores() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const lata1Ref = useRef<HTMLImageElement | null>(null);
  const lata2Ref = useRef<HTMLImageElement | null>(null);
  const lata3Ref = useRef<HTMLImageElement | null>(null);

  const tituloRef = useRef<HTMLHeadingElement | null>(null);

  const latasRef = useRef<HTMLDivElement | null>(null);

  const wrap1Ref = useRef<HTMLDivElement | null>(null);
  const wrap2Ref = useRef<HTMLDivElement | null>(null);
  const wrap3Ref = useRef<HTMLDivElement | null>(null);

  // En pantallas pequeñas las latas se deslizan: se empieza por la del centro
  useEffect(() => {
    const latas = latasRef.current;

    if (latas) {
      latas.scrollLeft = (latas.scrollWidth - latas.clientWidth) / 2;
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    const lata1 = lata1Ref.current;
    const lata2 = lata2Ref.current;
    const lata3 = lata3Ref.current;

    const titulo = tituloRef.current;

    if (!video || !lata1 || !lata2 || !lata3 || !titulo) {
      return;
    }

    const wrappers = [
      wrap1Ref.current,
      wrap2Ref.current,
      wrap3Ref.current,
    ].filter(Boolean) as HTMLDivElement[];

    const handleMouseEnter = (wrap: HTMLDivElement) => {
      wrap.classList.add("hovered");
    };

    const handleMouseLeave = (wrap: HTMLDivElement) => {
      wrap.classList.remove("hovered");
    };

    wrappers.forEach((wrap) => {
      wrap.addEventListener("mouseenter", () => handleMouseEnter(wrap));

      wrap.addEventListener("mouseleave", () => handleMouseLeave(wrap));
    });

    const handleEnded = () => {
      video.pause();
      video.currentTime = video.duration;
    };

    const handlePlay = () => {
      setTimeout(() => {
        lata2.classList.add("visible");
      }, 2000);

      setTimeout(() => {
        lata1.classList.add("visible");
        lata3.classList.add("visible");
      }, 2700);

      setTimeout(() => {
        titulo.classList.add("visible");
      }, 3600);
    };

    video.addEventListener("ended", handleEnded);

    handlePlay();

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="video-container">
      <video ref={videoRef} id="bgVideo" autoPlay muted playsInline>
        <source src={jungleVideo} type="video/mp4" />
      </video>

      <div className="overlay"></div>
      <Nav />

      <div className="hero-content">
        <h1 className="titulo" id="titulo" ref={tituloRef}>
          DESCUBRE LA <span>GAMA </span>
          <span className="neon">NEÓN</span>
        </h1>

        <div className="latas" ref={latasRef}>
          <div className="lata-wrap" id="wrap1" ref={wrap1Ref}>
            <img
              className="lata"
              id="lata1"
              ref={lata1Ref}
              src={lata1Img}
              alt="Lata 1"
            />
          </div>

          <div className="lata-wrap" id="wrap2" ref={wrap2Ref}>
            <img
              className="lata"
              id="lata2"
              ref={lata2Ref}
              src={lata2Img}
              alt="Lata 2"
            />
          </div>

          <div className="lata-wrap" id="wrap3" ref={wrap3Ref}>
            <img
              className="lata"
              id="lata3"
              ref={lata3Ref}
              src={lata3Img}
              alt="Lata 3"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
