import { useEffect, useState } from "react";

// Original atlases: 8 columns × 11 rows, 192 × 208 pixels per cell.
const animations = {
  idle: { row: 0, frames: 6, interval: 160 },
  "running-right": { row: 1, frames: 8, interval: 90 },
  "running-left": { row: 2, frames: 8, interval: 90 },
  waving: { row: 3, frames: 4, interval: 170 },
  jumping: { row: 4, frames: 5, interval: 130 },
  failed: { row: 5, frames: 8, interval: 140 },
  waiting: { row: 6, frames: 6, interval: 180 },
  running: { row: 7, frames: 6, interval: 160 },
  review: { row: 8, frames: 6, interval: 160 },
};

export default function EsterSprite({ costume, animation = "idle" }) {
  const [tick, setTick] = useState(0);
  const { row, frames, interval } = animations[animation] || animations.idle;
  // Both running directions share the gait clock: turning keeps the foot phase.
  const sequence = animation.startsWith("running-") ? "locomotion" : animation;

  useEffect(() => {
    setTick(0);
    const timer = setInterval(() => setTick(frame => (frame + 1) % frames), interval);
    return () => clearInterval(timer);
  }, [sequence, frames, interval]);

  const frame = tick % frames;
  return <svg className="girl-pixel ester-sprite" viewBox={`${frame * 192} ${row * 208} 192 208`} data-animation={animation} data-frame={frame} aria-hidden="true">
    <image href={costume.sprite} width="1536" height="2288"/>
  </svg>;
}
