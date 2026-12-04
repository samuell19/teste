// Procedural crowd claps: short filtered noise bursts, varied timing and stereo.
// The context is unlocked by the user's "Subir ao palco" click.
export function createApplauseAudio() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = .23;
  master.connect(context.destination);
  let sources = [];
  let muted = false;
  void context.resume().catch(() => {});
  const stop = () => {
    for (const source of sources) { try { source.stop(); } catch {} }
    sources = [];
  };
  return {
    play() {
      stop();
      const start = context.currentTime + .05;
      for (let i = 0; i < 125; i++) {
        const time = i / 19 + Math.random() * .065;
        const duration = .055 + Math.random() * .07;
        const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
        const data = buffer.getChannelData(0);
        for (let j = 0; j < data.length; j++) data[j] = (Math.random() * 2 - 1) * Math.exp(-j / data.length * 5);
        const source = context.createBufferSource();
        source.buffer = buffer;
        const filter = context.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 900 + Math.random() * 1800;
        filter.Q.value = .55;
        const gain = context.createGain();
        gain.gain.value = (.35 + Math.random() * .45) * Math.min(1, time * 2 + .25) * Math.min(1, (7 - time) / 1.8);
        const pan = context.createStereoPanner();
        pan.pan.value = Math.random() * 1.6 - .8;
        source.connect(filter).connect(gain).connect(pan).connect(master);
        source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); pan.disconnect(); };
        source.start(start + time);
        sources.push(source);
      }
    },
    toggleMute() { muted = !muted; master.gain.setTargetAtTime(muted ? 0 : .23, context.currentTime, .03); return muted; },
    stop,
    dispose() { stop(); void context.close(); },
  };
}
