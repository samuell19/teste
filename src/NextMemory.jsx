import { useEffect, useRef, useState } from "react";
import { BookHeart, Heart, Music2 } from "lucide-react";

export default function NextMemory({ song, onReveal }) {
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  const opened = page > 0;
  useEffect(() => {
    if (!opened) return;
    const player = audio.current;
    player.volume = .12;
    player.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [opened]);

  return <div className={`next-memory next-memory-page-${page}`}>
    <p className="panel-kicker"><BookHeart size={15}/> LEMBRANÇA 04</p>
    {page === 0 ? <>
      <div className="memory-envelope" aria-hidden="true"><span>♡</span></div>
      <h2>A próxima memória</h2>
      <p className="panel-description">Ester, tem uma história que ainda não está nas fotos. Eu queria começar ela com você.</p>
      <button className="serve-button" onClick={() => { onReveal(); setPage(1); }}>Abrir a lembrança <Heart size={16}/></button>
    </> : <>
      <figure className="proposal-photo"><img src="/memoria-lado-a-lado.png" alt="Uma lembrança de vocês dois juntos"/><figcaption>Das memórias que a gente já tem…</figcaption></figure>
      {page === 1 ? <div className="proposal-letter" key="letter">
        <h2>Ester,</h2>
        <p>Eu amo as histórias que a gente já tem. As risadas, o carinho e esse nosso jeito de transformar qualquer momento em uma lembrança boa.</p>
        <p>Mas tem uma história que eu queria começar com você. Com mais encontros, mais abraços e muitos capítulos pela frente.</p>
        <button className="serve-button" onClick={() => setPage(2)}>Virar a página <Heart size={16}/></button>
      </div> : <div className="proposal-letter proposal-question" key="question">
        <span className="proposal-heart" aria-hidden="true">♡</span>
        <p>Minha próxima memória favorita começa com uma pergunta…</p>
        <h2>Quer namorar comigo?</h2>
        <p className="proposal-whisper">A resposta a gente dá aqui, juntinhos. 💜</p>
      </div>}
    </>}
    <audio ref={audio} src={song.src} loop preload="none"/>
    {page > 0 && <button className="proposal-music" aria-pressed={playing} onClick={() => {
      if (playing) { audio.current.pause(); setPlaying(false); }
      else audio.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }}><Music2 size={13}/>{playing ? "Pausar a trilha" : "Ouvir a trilha"}<small>{song.title} · {song.artist}</small></button>}
  </div>;
}
