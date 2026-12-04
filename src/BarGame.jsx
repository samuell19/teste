import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { BookHeart, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Disc3, Martini, Music2, Theater, X } from "lucide-react";

const memories = [
  { image: "/memoria-lado-a-lado.png", title: "Sempre do seu lado", text: "Até nos dias de cólica: plantão do carinho ativado 🐺" },
  { image: "/memoria-dupla.png", title: "Nós dois contra o mundo", text: "Uma dupla meio de outro planeta, mas que combina demais 👽" },
  { image: "/memoria-noite.png", title: "Noite sem juízo", text: "A gente brinda, ri e deixa a água pra amanhã 🥂" },
];
const songs = [
  { title: "Genesis", artist: "RAYE", src: "/music/raye-genesis.m4a" },
  { title: "Dinner & Diatribes", artist: "Hozier", src: "/music/hozier-dinner-diatribes.m4a" },
];
const spots = [
  { id: "jukebox", name: "Jukebox", x: 12, y: 73, type: "music", icon: Music2 },
  { id: "memories", name: "Cabine das memórias", x: 30, y: 74, type: "memories", icon: BookHeart },
  { id: "stage", name: "Palco burlesco", x: 53, y: 69, type: "stage", icon: Theater },
  { id: "bartender", name: "Barman", x: 81, y: 71, type: "bartender", icon: Martini },
];

function RoomArt() {
  return <svg className="room-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shapeRendering="crispEdges">
    <defs>
      <pattern id="floorTiles" width="80" height="48" patternUnits="userSpaceOnUse"><rect width="80" height="48" fill="#251635"/><path d="M0 0H80M0 0V48M40 0V48" stroke="#56336a" strokeWidth="2"/><path d="M0 24H80" stroke="#392249" strokeWidth="2"/></pattern>
      <pattern id="wallDots" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#281537"/><rect x="8" y="8" width="3" height="3" fill="#40264f"/><rect x="32" y="32" width="3" height="3" fill="#40264f"/></pattern>
      <linearGradient id="stageGlow" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#ed4da6" stopOpacity=".55"/><stop offset="1" stopColor="#8e36db" stopOpacity="0"/></linearGradient>
    </defs>
    <rect width="1200" height="480" fill="url(#wallDots)"/><rect y="466" width="1200" height="234" fill="url(#floorTiles)"/>
    <path d="M0 0H1200V32H0ZM0 32H24V464H0ZM1176 32H1200V464H1176Z" fill="#130d1e"/>
    <path d="M245 72H955V430H245Z" fill="#321541" stroke="#6f347e" strokeWidth="8"/><path d="M280 104H920V403H280Z" fill="#261334" stroke="#b43a8b" strokeWidth="5"/>
    <path d="M292 107H450V398H292ZM750 107H908V398H750Z" fill="#922d76"/><path d="M308 115H436V391H308ZM766 115H894V391H766Z" fill="#b53e89"/>
    <path d="M320 119H424V389H320ZM782 119H886V389H782Z" fill="#672454"/>
    <path d="M465 140H735V383H465Z" fill="url(#stageGlow)"/>
    <rect x="478" y="352" width="244" height="28" fill="#dc4ba7"/><rect x="458" y="380" width="284" height="24" fill="#842a82"/><rect x="438" y="404" width="324" height="24" fill="#542663"/>
    <rect x="526" y="170" width="8" height="186" fill="#ffe2a3"/><rect x="666" y="170" width="8" height="186" fill="#ffe2a3"/><rect x="526" y="170" width="8" height="186" fill="#fff0c8" opacity=".4"/><rect x="666" y="170" width="8" height="186" fill="#fff0c8" opacity=".4"/>
    <path d="M496 142H704V164H496Z" fill="#f7a7c9"/><path d="M506 142V125H526V142M546 142V125H566V142M586 142V125H606V142M626 142V125H646V142M666 142V125H686V142" fill="#f2bed4"/>
    <rect x="520" y="54" width="160" height="52" fill="#170d22" stroke="#e7a0d0" strokeWidth="4"/><text x="600" y="77" textAnchor="middle" fill="#ffafd5" fontSize="16" fontFamily="monospace">VELVET ROSE</text><text x="600" y="95" textAnchor="middle" fill="#e9b8ee" fontSize="9" fontFamily="monospace">BURLESQUE · COCKTAILS</text>
    <path d="M0 274H134V472H0Z" fill="#170e21" stroke="#805395" strokeWidth="5"/><rect x="18" y="296" width="98" height="120" fill="#39224b" stroke="#c04caa" strokeWidth="4"/><rect x="34" y="313" width="66" height="12" fill="#f0a5d6"/><rect x="34" y="341" width="66" height="52" fill="#271733"/><circle cx="68" cy="366" r="15" fill="#ad4fd0"/><path d="M68 350V382M52 366H84" stroke="#ffd5e9" strokeWidth="3"/><rect x="36" y="430" width="64" height="22" fill="#6d397a"/>
    <text x="66" y="263" textAnchor="middle" fill="#f1b2dc" fontSize="12" fontFamily="monospace">JUKEBOX</text>
    <path d="M816 272H1200V479H816Z" fill="#24142d"/><rect x="836" y="285" width="344" height="38" fill="#4d2862"/><rect x="826" y="323" width="374" height="28" fill="#d74c9f"/><rect x="826" y="351" width="374" height="108" fill="#6e327a"/><rect x="826" y="459" width="374" height="20" fill="#341b47"/>
    <path d="M850 263H1180V280H850Z" fill="#f58abf"/>
    <g fill="#21152e" stroke="#e3b3cd" strokeWidth="2"><path d="M867 197H893V263H867Z"/><path d="M914 173H939V263H914Z"/><path d="M959 190H984V263H959Z"/><path d="M1005 165H1031V263H1005Z"/><path d="M1053 187H1078V263H1053Z"/><path d="M1101 172H1128V263H1101Z"/><path d="M1148 193H1171V263H1148Z"/></g>
    <g fill="#a6e3c7"><rect x="873" y="204" width="14" height="25"/><rect x="920" y="180" width="13" height="32"/><rect x="965" y="197" width="13" height="24"/><rect x="1012" y="172" width="13" height="33"/><rect x="1059" y="194" width="13" height="28"/><rect x="1107" y="179" width="14" height="30"/><rect x="1153" y="200" width="13" height="25"/></g>
    <g className="bartender-art" shapeRendering="crispEdges"><rect x="1000" y="292" width="46" height="11" fill="#201528"/><rect x="1006" y="264" width="34" height="31" fill="#e2a57d"/><rect x="1002" y="253" width="42" height="15" fill="#211323"/><rect x="1008" y="245" width="32" height="10" fill="#291732"/><rect x="1010" y="278" width="7" height="4" fill="#231326"/><rect x="1029" y="278" width="7" height="4" fill="#231326"/><rect x="1017" y="290" width="19" height="8" fill="#a13d78"/><rect x="977" y="298" width="28" height="8" fill="#e2a57d"/><rect x="1042" y="298" width="24" height="8" fill="#e2a57d"/><rect x="988" y="290" width="14" height="9" fill="#d9cfeb"/><rect x="997" y="284" width="6" height="11" fill="#d9cfeb"/></g>
    <text x="1068" y="381" textAnchor="middle" fill="#f5b2d6" fontSize="12" fontFamily="monospace">THE BAR</text>
    <g fill="#321b42"><path d="M170 418H262V447H170Z"/><path d="M177 447H187V489H177ZM245 447H255V489H245Z"/><path d="M936 489H1026V516H936Z"/><path d="M944 516H954V554H944ZM1007 516H1017V554H1007Z"/></g>
    <g fill="#49265c"><ellipse cx="214" cy="421" rx="70" ry="16"/><ellipse cx="982" cy="491" rx="68" ry="15"/></g>
    <path d="M0 466H1200" stroke="#b45aa7" strokeWidth="5"/><path d="M0 477H1200" stroke="#da7bb4" strokeWidth="2" opacity=".55"/>
    <g fill="#ffe8a7"><rect x="192" y="42" width="7" height="7"/><rect x="996" y="78" width="6" height="6"/><rect x="108" y="162" width="5" height="5"/><rect x="1090" y="125" width="7" height="7"/><rect x="404" y="72" width="5" height="5"/></g>
    <g className="dancer-art" shapeRendering="crispEdges"><rect x="581" y="231" width="40" height="13" fill="#211429"/><rect x="590" y="207" width="25" height="26" fill="#dca17e"/><rect x="586" y="197" width="32" height="14" fill="#24142f"/><rect x="590" y="188" width="24" height="12" fill="#251430"/><rect x="600" y="222" width="5" height="4" fill="#25142f"/><rect x="601" y="231" width="11" height="33" fill="#c43f8a"/><rect x="600" y="260" width="12" height="49" fill="#282039"/><rect x="594" y="272" width="9" height="35" fill="#dca17e"/><rect x="610" y="272" width="9" height="35" fill="#dca17e"/><rect x="603" y="306" width="-1" height="0" fill="#000"/><rect x="589" y="306" width="15" height="8" fill="#20132a"/><rect x="610" y="306" width="15" height="8" fill="#20132a"/><path d="M592 215H568V205H532V198" fill="none" stroke="#dca17e" strokeWidth="8"/><path d="M613 215H635V205H666V195" fill="none" stroke="#dca17e" strokeWidth="8"/></g>
  </svg>;
}

function GirlSprite() {
  return <svg className="girl-pixel" viewBox="0 0 32 48" shapeRendering="crispEdges" aria-hidden="true">
    <rect x="10" y="2" width="12" height="5" fill="#24142d"/><rect x="7" y="7" width="18" height="13" fill="#392047"/><rect x="10" y="8" width="12" height="12" fill="#e9ad86"/><rect x="8" y="16" width="16" height="8" fill="#24142d"/><rect x="12" y="12" width="3" height="2" fill="#211426"/><rect x="19" y="12" width="3" height="2" fill="#211426"/><rect x="14" y="17" width="6" height="2" fill="#ad496d"/>
    <rect x="9" y="23" width="14" height="12" fill="#b33e91"/><rect x="5" y="25" width="5" height="13" fill="#e9ad86"/><rect x="22" y="25" width="5" height="13" fill="#e9ad86"/><rect x="7" y="35" width="8" height="10" fill="#2d2141"/><rect x="17" y="35" width="8" height="10" fill="#2d2141"/><rect x="5" y="44" width="11" height="3" fill="#d884aa"/><rect x="16" y="44" width="11" height="3" fill="#d884aa"/><rect x="9" y="27" width="14" height="3" fill="#f2c58d"/>
  </svg>;
}

export default function BarGame() {
  const [player, setPlayer] = useState({ x: 52, y: 86 });
  const [panel, setPanel] = useState(null);
  const [song, setSong] = useState(songs[0]);
  const [memoriesFound, setMemoriesFound] = useState([]);
  const [served, setServed] = useState(0);
  const [note, setNote] = useState("Uma noite só de vocês está começando…");

  const nearest = useMemo(() => spots.map(spot => ({ ...spot, distance: Math.hypot((spot.x - player.x) * .8, spot.y - player.y) })).sort((a, b) => a.distance - b.distance)[0], [player]);
  const canInteract = nearest?.distance < 22;

  const openSpot = spot => {
    setPlayer({ x: spot.x, y: spot.y });
    setPanel(spot.type);
    if (spot.type === "bartender") setNote("O barman já está polindo um copo pra vocês.");
    if (spot.type === "stage") setNote("As cortinas se abrem. O show começa sob a luz violeta.");
  };

  const move = (dx, dy) => setPlayer(current => ({ x: Math.max(5, Math.min(95, current.x + dx)), y: Math.max(62, Math.min(91, current.y + dy)) }));
  const interact = () => {
    if (!canInteract) return;
    openSpot(nearest);
  };

  useEffect(() => {
    const keydown = event => {
      if (panel) { if (event.key === "Escape") setPanel(null); return; }
      const moves = { ArrowLeft: [-3.5, 0], a: [-3.5, 0], A: [-3.5, 0], ArrowRight: [3.5, 0], d: [3.5, 0], D: [3.5, 0], ArrowUp: [0, -3], w: [0, -3], W: [0, -3], ArrowDown: [0, 3], s: [0, 3], S: [0, 3] };
      if (moves[event.key]) { event.preventDefault(); move(...moves[event.key]); }
      if (event.key === "e" || event.key === "E" || event.key === "Enter") interact();
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [panel, player, canInteract, nearest]);

  return <main className="burlesque-game">
    <div className="room-world" style={{ "--camera-shift": `${50 - player.x}%` }}>
      <RoomArt />
      <div className="room-shade" />
      <div className="people-silhouette guest-one" aria-hidden="true"><i/><b/><em/></div><div className="people-silhouette guest-two" aria-hidden="true"><i/><b/><em/></div>
      <div className="bar-girl" style={{ left: `${player.x}%`, top: `${player.y}%` }}><GirlSprite/><span>VOCÊ</span></div>
      {spots.map(spot => { const Icon = spot.icon; const near = nearest?.id === spot.id && canInteract; return <button key={spot.id} className={`world-hotspot ${near ? "is-near" : ""}`} style={{ left: `${spot.x}%`, top: `${spot.y - 8}%` }} onClick={() => openSpot(spot)} aria-label={`Explorar: ${spot.name}`}><i><Icon size={16}/></i><span>{spot.name}</span></button>; })}
      {canInteract && !panel && <button className="interact-prompt" style={{ left: `${player.x}%`, top: `${player.y - 9}%` }} onClick={interact}><kbd>E</kbd> {nearest.name}</button>}
    </div>
    <header className="game-hud"><div className="game-logo"><span className="logo-star">✦</span><span><b>VELVET ROSE</b><small>BURLESQUE BAR · NATAL</small></span></div><div className="hud-memories"><BookHeart size={16}/><span>{memoriesFound.length}/3 lembranças</span></div></header>
    <aside className="game-note"><span className="note-light"/>{note}</aside>
    <section className="movement-controls" aria-label="Controles de movimento"><button onClick={() => move(0, -4)} aria-label="Andar para cima"><ChevronUp/></button><div><button onClick={() => move(-4, 0)} aria-label="Andar para a esquerda"><ChevronLeft/></button><button className="control-center" onClick={interact} aria-label="Interagir">E</button><button onClick={() => move(4, 0)} aria-label="Andar para a direita"><ChevronRight/></button></div><button onClick={() => move(0, 4)} aria-label="Andar para baixo"><ChevronDown/></button></section>
    <div className="control-help">SETAS / WASD PARA ANDAR <span>·</span> E PARA INTERAGIR</div>
    {panel && <div className="game-overlay" onClick={event => { if (event.target === event.currentTarget) setPanel(null); }}><section className={`game-panel panel-${panel}`} role="dialog" aria-modal="true">
      <button className="panel-close" onClick={() => setPanel(null)} aria-label="Fechar"><X size={18}/></button>
      {panel === "music" && <><p className="panel-kicker"><Disc3 size={15}/> A JUKEBOX</p><h2>Escolhe a trilha</h2><div className="song-list">{songs.map(track => <button key={track.title} className={`song-choice ${song.title === track.title ? "selected" : ""}`} onClick={() => setSong(track)}><Music2 size={17}/><span><b>{track.title}</b><small>{track.artist}</small></span><span className="song-play">▶</span></button>)}</div><div className="audio-deck"><small>TOCANDO AGORA · {song.artist.toUpperCase()}</small><audio key={song.src} controls autoPlay preload="auto" src={song.src}>Seu navegador não suporta este áudio.</audio></div></>}
      {panel === "memories" && <><p className="panel-kicker"><BookHeart size={15}/> CAIXA DE LEMBRANÇAS</p><h2>Pedacinhos de vocês</h2><p className="panel-description">Cada cantinho guarda uma história boa. Escolhe uma pra revelar.</p><div className="memory-grid">{memories.map((memory, index) => <button key={memory.title} className={`memory-card ${memoriesFound.includes(index) ? "found" : ""}`} onClick={() => setMemoriesFound(current => current.includes(index) ? current : [...current, index])}><img src={memory.image} alt=""/><span>{memoriesFound.includes(index) ? memory.title : `Lembrança 0${index + 1}`}</span><small>{memoriesFound.includes(index) ? memory.text : "TOQUE PARA DESCOBRIR"}</small></button>)}</div></>}
      {panel === "bartender" && <><p className="panel-kicker"><Martini size={15}/> NO BALCÃO</p><h2>O barman já viu vocês chegando</h2><div className={`bartender-scene ${served ? "shaking" : ""}`}><div className="mini-bartender"><span/><i/><b/></div><div className="mini-shaker">▰</div><div className="mini-glass">◢</div></div><p className="panel-description">“Pra primeira rodada, a casa sugere um <b>{["Velvet Kiss", "Purple Haze", "Rose Royale"][served % 3]}</b>.”</p><button className="serve-button" onClick={() => { setServed(value => value + 1); setNote("O barman está preparando mais um drink 🍸"); }}>Preparar um drink <Martini size={16}/></button></>}
      {panel === "stage" && <><p className="panel-kicker"><Theater size={15}/> PALCO PRINCIPAL</p><h2>Um show só pra vocês</h2><div className="stage-mini"><span className="mini-pole"/><span className="mini-dancer">✦</span><span className="stage-curtain left"/><span className="stage-curtain right"/></div><p className="panel-description">Veludo, luzes violetas e uma apresentação burlesca cheia de charme. Pega um lugar pertinho do palco.</p><button className="serve-button" onClick={() => { setPanel(null); setNote("Vocês se acomodam pra curtir o espetáculo ✨"); }}>Sentar e assistir <Theater size={16}/></button></>}
    </section></div>}
  </main>;
}
