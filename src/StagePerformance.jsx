import { useEffect, useRef, useState } from "react";
import EsterSprite from "./EsterSprite.jsx";
import atlases from "./dance-atlases.json";

const DURATION = 24000;
const ease = t => t * t * (3 - 2 * t);

export function choreography(ms) {
  if (ms < 2000) return { section: "entrada", title: "A noite é da Ester", x: 472 + 128 * ease(ms / 2000), y: 374, animation: "running-right" };
  if (ms < 3600) return { section: "saudacao", title: "Um olhar para o público", x: 600, y: 374, pose: 0 };
  if (ms < 5100) return { section: "alcance", title: "No ritmo das luzes", x: 600, y: 374, pose: 1 };
  if (ms < 11500) {
    const t = (ms - 5100) / 1600;
    const phase = t % 1;
    return { section: "giro", title: "Giro de veludo", x: 600 + Math.sin(t * Math.PI * 2) * 21, y: 369 - Math.sin(phase * Math.PI) * 12, pose: [2, 3, 4, 3][Math.floor(t) % 4], mirror: Math.cos(t * Math.PI * 2) < 0, angle: Math.sin(t * Math.PI * 2) * 5 };
  }
  if (ms < 14100) {
    const t = (ms - 11500) / 2600;
    return { section: "suspensao", title: "Leve como uma pluma", x: 600, y: 374 - Math.sin(t * Math.PI) * 29, pose: t < .55 ? 4 : 5, angle: Math.sin(t * Math.PI * 2) * 6 };
  }
  if (ms < 16300) return { section: "passos", title: "O último compasso", x: 600 + Math.sin((ms - 14100) / 350) * 27, y: 374, pose: Math.floor((ms - 14100) / 550) % 2 ? 0 : 6 };
  if (ms < 18300) return { section: "reverencia", title: "Aplausos para a Ester!", x: 600, y: 374, pose: 7 };
  if (ms < 22300) return { section: "aplausos", title: "Bravo! Mais uma!", x: 600, y: 374, pose: Math.floor((ms - 18300) / 1000) % 2 ? 0 : 6 };
  return { section: "saida", title: "Até o próximo espetáculo", x: 600 - 128 * ease((ms - 22300) / 1700), y: 374, animation: "running-left" };
}

export default function StagePerformance({ costume, onComplete, onApplause }) {
  const [elapsed, setElapsed] = useState(0);
  const finish = useRef(onComplete);
  finish.current = onComplete;
  const applause = elapsed >= 16300;
  useEffect(() => { if (applause) onApplause(); }, [applause, onApplause]);
  useEffect(() => {
    let request;
    const started = performance.now();
    const tick = now => {
      const time = now - started;
      if (time >= DURATION) { finish.current(); return; }
      setElapsed(time);
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, []);

  const pose = choreography(elapsed);
  const atlas = atlases[costume.id];
  const cellW = atlas.width / 4, cellH = atlas.height / 2;
  return <>
    <div className="show-vignette"/>
    <svg className="stage-performance" viewBox="0 0 1200 700" aria-label={`Ester no palco: ${pose.title}`} data-section={pose.section}>
      <defs>
        <radialGradient id="show-pool"><stop stopColor="#ffcce9" stopOpacity=".55"/><stop offset="1" stopColor="#f684c7" stopOpacity="0"/></radialGradient>
        <linearGradient id="show-beam" x2="0" y2="1"><stop stopColor="#ffe0b7" stopOpacity=".08"/><stop offset="1" stopColor="#ff9ddc" stopOpacity=".25"/></linearGradient>
      </defs>
      <g className="show-beam beam-left"><path d="M470 145 420 373H710Z" fill="url(#show-beam)"/></g>
      <g className="show-beam beam-right"><path d="M730 145 490 373H780Z" fill="url(#show-beam)"/></g>
      <ellipse cx="600" cy="374" rx="130" ry="22" fill="url(#show-pool)"/>
      <ellipse cx={pose.x} cy="374" rx="24" ry="4" fill="#160d2580"/>
      <g transform={`translate(${pose.x} ${pose.y}) rotate(${pose.angle || 0}) scale(${pose.mirror ? -1 : 1} 1)`}>
        {pose.animation ? <svg x="-61" y="-122" width="122" height="132" viewBox="0 0 192 208"><EsterSprite costume={costume} animation={pose.animation}/></svg> : <svg x="-68" y="-122" width="136" height="122" viewBox={`${pose.pose % 4 * cellW} ${Math.floor(pose.pose / 4) * cellH} ${cellW} ${cellH}`} overflow="hidden" className="dance-sprite"><image href={atlas.src} width={atlas.width} height={atlas.height}/></svg>}
      </g>
      {elapsed > 16300 && <g className="show-sparkles" fill="#ffe6b5"><text x="527" y="266">✦</text><text x="669" y="245">✧</text><text x="640" y="303">✦</text></g>}
      {applause && <g className="finale-effects" aria-hidden="true">
        {[0, 1].map(side => <g key={side} transform={`translate(${side ? 748 : 452} 378)`}>{Array.from({ length: 18 }, (_, i) => <rect key={i} className="finale-confetti" x="0" y="0" width={i % 3 ? 4 : 6} height="3" fill={["#ffe2a6", "#f896ce", "#c5a5ff", "#fff4dc"][i % 4]} style={{ "--drift": `${(side ? -1 : 1) * (20 + (i * 37) % 210)}px`, "--rise": `${-70 - (i * 31) % 170}px`, animationDelay: `${i * .055}s`, animationDuration: `${2.1 + i % 4 * .2}s` }}/>)}</g>)}
        {[0, 1, 2].map(i => <circle key={i} className="applause-ring" cx="600" cy="326" r="45" fill="none" stroke={i % 2 ? "#ffacd6" : "#ffe5a9"} strokeWidth="2" style={{ animationDelay: `${i * .65}s` }}/>)}
        <g className="finale-banner"><text x="600" y="213" textAnchor="middle">BRAVO, ESTER!</text><text x="600" y="231" textAnchor="middle" className="finale-banner-small">✦ Uma noite para lembrar ✦</text></g>
      </g>}
      <g className="show-marquee"><text x="600" y="114" textAnchor="middle">ESTER · VELVET ROSE</text><text x="600" y="133" textAnchor="middle" className="show-subtitle">{pose.title}</text></g>
    </svg>
    <div className="show-progress" role="progressbar" aria-label="Apresentação da Ester" aria-valuenow={Math.round(elapsed / DURATION * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${elapsed / DURATION * 100}%` }}/></div>
  </>;
}
