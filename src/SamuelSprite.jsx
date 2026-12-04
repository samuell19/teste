import { useEffect, useState } from "react";

const animations = {
  idle: { row: 0, frames: 6, interval: 160 },
  "running-right": { row: 1, frames: 8, interval: 90 },
  "running-left": { row: 2, frames: 8, interval: 90 },
  waving: { row: 3, frames: 4, interval: 170 },
  jumping: { row: 4, frames: 5, interval: 130 },
  waiting: { row: 6, frames: 6, interval: 180 },
  running: { row: 7, frames: 6, interval: 160 },
  review: { row: 8, frames: 6, interval: 160 },
  looking: { row: 9, frames: 8, interval: 175 },
  "looking-down": { row: 10, frames: 8, interval: 175 },
};

export default function SamuelSprite({ animation = "waiting" }) {
  const [frame, setFrame] = useState(0);
  const { row, frames, interval } = animations[animation] || animations.waiting;

  useEffect(() => {
    setFrame(0);
    const timer = setInterval(() => setFrame(current => (current + 1) % frames), interval);
    return () => clearInterval(timer);
  }, [animation, frames, interval]);

  return <svg className="partner-sprite" viewBox={`${frame * 192} ${row * 208} 192 208`} aria-hidden="true" shapeRendering="crispEdges">
    <image href="/characters/samuel.png" width="1536" height="2288"/>
  </svg>;
}
