import { useRef, useState } from "react";
import { Heart, Sparkles } from "lucide-react";

const fotos = [
  { image: "/convite-colica.png", alt: "Meme da cólica", className: "photo-colica" },
  { image: "/convite-amor.png", alt: "Dois alienígenas de mãos dadas", className: "photo-alien" },
  { image: "/convite-drink.png", alt: "Meme de alguém bebendo", className: "photo-drink" },
];

export default function Pedido() {
  const [answer, setAnswer] = useState("");
  const [noPosition, setNoPosition] = useState(null);
  const noButton = useRef(null);

  const dodgeNo = () => {
    const bounds = noButton.current?.getBoundingClientRect();
    if (!bounds) return;
    const margin = 16;
    const maxX = Math.max(margin, window.innerWidth - bounds.width - margin);
    const maxY = Math.max(margin, window.innerHeight - bounds.height - margin);
    let x = margin + Math.random() * (maxX - margin);
    let y = margin + Math.random() * (maxY - margin);
    for (let attempt = 0; attempt < 8 && Math.hypot(x + bounds.width / 2 - (bounds.left + bounds.width / 2), y + bounds.height / 2 - (bounds.top + bounds.height / 2)) < 150; attempt++) {
      x = margin + Math.random() * (maxX - margin);
      y = margin + Math.random() * (maxY - margin);
    }
    setNoPosition({ left: x, top: y });
  };

  return <main className="proposal-page bar-invite">
    <div className="proposal-stars" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 43 + 7) % 100}%`, top: `${(i * 67 + 9) % 100}%`, animationDelay: `${-(i % 7)}s` }} />)}</div>
    <div className="bar-glow" aria-hidden="true" />
    <header className="proposal-header"><span><Heart size={16} fill="currentColor" /> </span><span></span></header>
    <section className="onepage-card">
      {fotos.map(foto => <img key={foto.image} className={`onepage-photo ${foto.className}`} src={foto.image} alt={foto.alt} />)}
      <div className="onepage-copy">
        <h1>Quer sair<br/><span>comigo?</span></h1>
        <p className="onepage-details">Diamond Drinks <span>✦</span> sexta às <strong>20h</strong></p>
        <p className="onepage-subtitle">Vamos tomar uns drinks que você merece e conversar bastante. Quero muito passar um tempinho com você.</p>
        {answer ? <div className="answer-note"><Heart size={18} fill="currentColor"/> Aí sim! Te espero às 20h 💚</div> : <div className="answer-actions"><button className="proposal-button yes-button" onClick={() => setAnswer("sim")}>Quero simm! te amo <Heart size={17} fill="currentColor"/></button><button ref={noButton} className={`maybe-button runaway-no ${noPosition ? "is-running" : ""}`} style={noPosition ? { left: noPosition.left, top: noPosition.top } : undefined} onMouseEnter={dodgeNo} onFocus={dodgeNo} onTouchStart={event => { event.preventDefault(); dodgeNo(); }} onClick={event => { event.preventDefault(); dodgeNo(); }}>Hoje não… te odeio</button></div>}
        <p className="invite-fineprint"><span>*</span> Tudo bem me odiar bebe..</p>
      </div>
      <video className="onepage-video" src="/convite-video.mp4" autoPlay muted loop playsInline aria-label="Vídeo surpresa para o convite" />
      <span className="onepage-doodle doodle-one" aria-hidden="true">✳</span><span className="onepage-doodle doodle-two" aria-hidden="true">♥</span>
    </section>
  </main>;
}
