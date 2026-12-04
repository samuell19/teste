import { useCallback, useEffect, useRef, useState } from "react";

const directions = {
  arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0],
  arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1],
};

export function advancePlayer(position, dx, dy, seconds, room) {
  const length = Math.hypot(dx, dy) || 1;
  const distance = 168 * seconds;
  return {
    x: Math.max(room === "corridor" ? 8 : 5, Math.min(room === "corridor" ? 88 : 95, position.x + dx / length * distance / 12)),
    y: Math.max(room === "corridor" ? 80 : room === "wardrobe" ? 65 : 67, Math.min(room === "corridor" ? 89 : 91, position.y + dy / length * distance / 7)),
  };
}

export default function usePlayerMovement(room, panel) {
  const [player, updatePlayer] = useState({ x: 52, y: 86 });
  const [motion, setMotion] = useState("idle");
  const position = useRef(player);
  const keys = useRef(new Set());
  const pointers = useRef(new Map());
  const facing = useRef("right");
  const gesture = useRef({ name: "idle", until: 0 });

  const clearInput = useCallback(() => {
    keys.current.clear();
    pointers.current.clear();
    setMotion(current => current.startsWith("running-") ? "idle" : current);
  }, []);

  const setPlayer = useCallback(value => {
    clearInput();
    position.current = typeof value === "function" ? value(position.current) : value;
    updatePlayer(position.current);
  }, [clearInput]);

  const animate = useCallback((name, duration = 650) => {
    gesture.current = { name, until: performance.now() + duration };
    setMotion(name);
  }, []);

  useEffect(() => {
    clearInput();
    let request;
    let previous = performance.now();
    const frame = now => {
      const elapsed = Math.min((now - previous) / 1000, .05);
      previous = now;
      let dx = 0, dy = 0;
      for (const key of keys.current) {
        dx += directions[key][0]; dy += directions[key][1];
      }
      for (const pointer of pointers.current.values()) {
        dx += pointer.direction[0]; dy += pointer.direction[1];
      }
      dx = Math.sign(dx); dy = Math.sign(dy);
      let walking = false;
      if (!panel && (dx || dy)) {
        const next = advancePlayer(position.current, dx, dy, elapsed, room);
        walking = next.x !== position.current.x || next.y !== position.current.y;
        if (walking) {
          if (dx) facing.current = dx < 0 ? "left" : "right";
          position.current = next;
          updatePlayer(next);
        }
      }
      const activeGesture = gesture.current.until > now;
      const nextMotion = activeGesture ? gesture.current.name : walking ? `running-${facing.current}` : "idle";
      setMotion(current => current === nextMotion ? current : nextMotion);
      request = requestAnimationFrame(frame);
    };
    request = requestAnimationFrame(frame);

    const down = event => {
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))) return;
      const key = event.key.toLowerCase();
      if (directions[key]) {
        if (panel) return;
        event.preventDefault();
        // Starting to run interrupts a greeting; jumping can finish while moving.
        if (!keys.current.size && gesture.current.name !== "jumping") gesture.current.until = 0;
        keys.current.add(key);
      } else if (!panel && !event.repeat && (event.code === "Space" || key === "q")) {
        event.preventDefault();
        animate(key === "q" ? "waving" : "jumping", key === "q" ? 680 : 650);
      }
    };
    const up = event => keys.current.delete(event.key.toLowerCase());
    const hidden = () => { if (document.hidden) clearInput(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clearInput);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      cancelAnimationFrame(request);
      clearInput();
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clearInput);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [room, panel, clearInput, animate]);

  const directionControl = (dx, dy) => ({
    onPointerDown: event => {
      if (panel || event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      gesture.current.until = 0;
      pointers.current.set(event.pointerId, { direction: [dx, dy], started: performance.now() });
    },
    onPointerUp: event => {
      const pointer = pointers.current.get(event.pointerId);
      if (pointer && !panel && performance.now() - pointer.started < 80) {
        // A short tap still takes a small step, even between animation frames.
        position.current = advancePlayer(position.current, dx, dy, .08, room);
        updatePlayer(position.current);
        if (dx) facing.current = dx < 0 ? "left" : "right";
        animate(`running-${facing.current}`, 160);
      }
      pointers.current.delete(event.pointerId);
    },
    onPointerCancel: event => pointers.current.delete(event.pointerId),
    onLostPointerCapture: event => pointers.current.delete(event.pointerId),
    onClick: event => {
      if (event.detail !== 0 || panel) return;
      position.current = advancePlayer(position.current, dx, dy, .12, room);
      updatePlayer(position.current);
    },
  });

  return { player, setPlayer, motion, animate, directionControl };
}
