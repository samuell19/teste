import { useState } from "react";
import { createPortal } from "react-dom";
import { Heart, Sparkles } from "lucide-react";

const fotos = [
  { image: "/convite-colica.png", alt: "Meme da cólica", className: "photo-colica" },
  { image: "/convite-amor.png", alt: "Dois alienígenas de mãos dadas", className: "photo-alien" },
  { image: "/convite-drink.png", alt: "Meme de alguém bebendo", className: "photo-drink" },
];

export default function Pedido() {
  const [answer, setAnswer] = useState("");
  const [noPosition, setNoPosition] = useState(null);
  const dodgeNo = () => {
    const button = document.querySelector(".runaway-no");
    if (!button) return;
    const buttonBounds = button.getBoundingClientRect();
    const margin = 16;
    const maxLeft = Math.max(margin, window.innerWidth - buttonBounds.width - margin);
    const maxTop = Math.max(margin, window.innerHeight - buttonBounds.height - margin);
    const corners = [
      { left: margin, top: margin },
      { left: maxLeft, top: margin },
      { left: margin, top: maxTop },
      { left: maxLeft, top: maxTop },
    ];
    const available = corners.filter(point => !noPosition || point.left !== noPosition.left || point.top !== noPosition.top);
    const { left, top } = available[Math.floor(Math.random() * available.length)] || corners[0];
    setNoPosition({ left, top });
  };
  const refusalButton = <button className={`maybe-button runaway-no ${noPosition ? "is-running" : ""}`} style={noPosition ? { left: noPosition.left, top: noPosition.top } : undefined} onClick={event => { event.preventDefault(); dodgeNo(); }}>Hoje não… te odeio</button>;

  return <>
  <main className="proposal-page bar-invite">
    <div className="proposal-stars" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 43 + 7) % 100}%`, top: `${(i * 67 + 9) % 100}%`, animationDelay: `${-(i % 7)}s` }} />)}</div>
    <div className="bar-glow" aria-hidden="true" />
    <header className="proposal-header"><span><Heart size={16} fill="currentColor" /> </span><span></span></header>
    <section className="onepage-card">
      {fotos.map(foto => <img key={foto.image} className={`onepage-photo ${foto.className}`} src={foto.image} alt={foto.alt} />)}
      <div className="onepage-copy">
        <h1>Quer sair<br/><span>comigo?</span></h1>
        <p className="onepage-details">Diamond Drinks <span>✦</span> sexta às <strong>20h</strong></p>
        <p className="onepage-address">Av. dos Pinheirais, 10 · Neópolis, Natal</p>
        <p className="onepage-subtitle">Vamos tomar uns drinks que você merece e conversar bastante. Quero muito passar um tempinho com você.</p>
        {answer ? <div className="answer-note"><Heart size={18} fill="currentColor"/> Ebaaa, nos encontramos lá então. Um beijo bebê. te amo 🤠💞💘</div> : <div className="answer-actions"><button className="proposal-button yes-button" onClick={() => setAnswer("sim")}>Quero simm! te amo <Heart size={17} fill="currentColor"/></button>{!noPosition && refusalButton}</div>}
        <p className="invite-fineprint"><span>*</span> Tudo bem me odiar bebe..</p>
      </div>
      <video className="onepage-video" src="/convite-video.mp4" autoPlay muted loop playsInline aria-label="Vídeo surpresa para o convite" />
      <span className="onepage-doodle doodle-one" aria-hidden="true">✳</span><span className="onepage-doodle doodle-two" aria-hidden="true">♥</span>
    </section>
    <div className="invite-player"><span>RAYE · Genesis</span><audio autoPlay controls preload="auto" aria-label="Tocar RAYE, Genesis"><source src="/convite-musica.m4a" type="audio/mp4"/>Seu navegador não suporta este áudio.</audio></div>
  </main>
  {noPosition && !answer && createPortal(refusalButton, document.body)}
  </>;
}
