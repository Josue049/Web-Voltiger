import { useRef, useState } from "react";

import "./comunidad.css";

import jungleVideo from "../assets/jungle.mp4";
import { trazos } from "../assets/tigre";
import Nav from "../components/nav";

const colores = [
  { nombre: "Venom Lime", tono: 145 },
  { nombre: "Solar Fang", tono: 32 },
  { nombre: "Night Pulse", tono: 278 },
  { nombre: "Rosa neón", tono: 322 },
];

const neon = (tono: number) => `hsl(${tono} 100% 55%)`;
const nucleo = (tono: number) => `hsl(${tono} 100% 90%)`;
const tamano = (texto: string) => Math.min(120, 1080 / Math.max(texto.length, 1));

// Dibuja el cartel de 1080 x 1350 con la selva, el tigre y el nombre
async function crearCartel(video: HTMLVideoElement | null, nombre: string, tono: number) {
  await document.fonts.load("900 100px Inter");
  const lienzo = document.createElement("canvas");
  lienzo.width = 1080;
  lienzo.height = 1350;
  const c = lienzo.getContext("2d")!;
  c.fillStyle = "#050507";
  c.fillRect(0, 0, 1080, 1350);
  if (video?.videoWidth) {
    const ancho = video.videoHeight * 0.8;
    c.drawImage(video, (video.videoWidth - ancho) / 2, 0, ancho, video.videoHeight, 0, 0, 1080, 1350);
  }
  const sombra = c.createRadialGradient(540, 560, 100, 540, 640, 900);
  sombra.addColorStop(0, "rgba(0,0,0,0.45)");
  sombra.addColorStop(1, "rgba(0,0,0,0.92)");
  c.fillStyle = sombra;
  c.fillRect(0, 0, 1080, 1350);

  c.save();
  c.translate(127, 80);
  c.lineCap = c.lineJoin = "round";
  const lineas = trazos.map((d) => new Path2D(d));
  const pintar = (color: string, grosor: number, brillo: number) => {
    c.strokeStyle = c.shadowColor = color;
    c.lineWidth = grosor;
    c.shadowBlur = brillo;
    lineas.forEach((l) => c.stroke(l));
  };
  pintar(neon(tono), 13, 60);
  pintar(neon(tono), 13, 20);
  pintar(nucleo(tono), 5, 0);
  c.restore();

  c.textAlign = "center";
  c.font = `900 ${tamano(nombre) * 1.15}px Inter, sans-serif`;
  c.shadowColor = neon(tono);
  c.fillStyle = nucleo(tono);
  for (const brillo of [70, 24]) {
    c.shadowBlur = brillo;
    c.fillText(nombre, 540, 1150);
  }
  c.shadowBlur = 0;
  c.fillStyle = "white";
  c.font = "700 32px Inter, sans-serif";
  c.fillText("VOLTIGER: NEON JUNGLE", 540, 1262);

  return new Promise<Blob>((ok, mal) => lienzo.toBlob((b) => (b ? ok(b) : mal(new Error("Sin imagen"))), "image/png"));
}

export default function Comunidad() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [nombre, setNombre] = useState("");
  const [tono, setTono] = useState(32);
  const [aviso, setAviso] = useState("");

  const rotulo = nombre.trim().toUpperCase() || "TU NOMBRE";

  const guardar = async () => {
    try {
      const imagen = await crearCartel(videoRef.current, nombre.trim() ? rotulo : "VOLTIGER", tono);
      const url = URL.createObjectURL(imagen);
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = "mi-tigre-voltiger.png";
      enlace.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setAviso("Listo, tu tigre se guardó como imagen.");
    } catch {
      setAviso("No se pudo crear la imagen. Prueba otra vez.");
    }
  };

  return (
    <div className="comunidad" style={{ "--neon": neon(tono), "--nucleo": nucleo(tono) } as React.CSSProperties}>
      <video ref={videoRef} autoPlay muted playsInline>
        <source src={jungleVideo} type="video/mp4" />
      </video>
      <div className="comunidad-sombra"></div>
      <Nav />

      <div className="comunidad-panel">
        <div className="comunidad-controles">
          <h1>Enciende <span>tu tigre</span></h1>
          <p>Ponle tu nombre, elige su neón y llévatelo como imagen.</p>

          <label htmlFor="nombre">Tu nombre</label>
          <input id="nombre" type="text" maxLength={14} autoComplete="off" value={nombre} onChange={(e) => setNombre(e.target.value)} />

          <label htmlFor="tono">Tu neón</label>
          <div className="comunidad-colores">
            {colores.map((c) => (
              <button key={c.tono} type="button" title={c.nombre} aria-label={c.nombre} aria-pressed={c.tono === tono}
                style={{ background: neon(c.tono) }} onClick={() => setTono(c.tono)} />
            ))}
          </div>
          <input id="tono" type="range" min="0" max="359" value={tono} onChange={(e) => setTono(Number(e.target.value))} />

          <button type="button" className="cta-btn" onClick={guardar}>Guardar mi tigre</button>
          <p className="comunidad-aviso" role="status">{aviso}</p>
        </div>

        <svg className="comunidad-tigre" viewBox="-40 20 906 1040" role="img" aria-label={`Tigre de neón con el nombre ${rotulo}`}>
          {["halo", "tubo", "nucleo"].map((capa) => (
            <g key={capa} className={capa}>
              {trazos.map((d, i) => (
                <path key={i} d={d} pathLength={1} style={{ animationDelay: `${Math.floor(i / 2) * 0.07}s` }} />
              ))}
            </g>
          ))}
          <text x="413" y="1010" textAnchor="middle" fontSize={tamano(rotulo)} className={nombre.trim() ? "" : "vacio"}>{rotulo}</text>
        </svg>
      </div>
    </div>
  );
}
