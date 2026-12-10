// Needle sounds, generated in the browser: a soft thump when the needle lands
// and a looping crackle of surface noise and pops.

let ac = null, buf = null, gain = null, src = null;

export function initAudio() {
  try {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ac = new AC();
      const sr = ac.sampleRate, len = sr * 4;
      buf = ac.createBuffer(1, len, sr);
      const ch = buf.getChannelData(0);
      let pop = 0, amp = 0;
      for (let i = 0; i < len; i++) {
        if (pop <= 0 && Math.random() < 0.0009) { pop = 20 + Math.random() * 60; amp = 0.25 + Math.random() * 0.75; }
        let v = (Math.random() * 2 - 1) * 0.025;
        if (pop > 0) { v += (Math.random() * 2 - 1) * amp * (pop / 80); pop--; }
        ch[i] = v;
      }
      gain = ac.createGain();
      gain.gain.value = 0;
      const lp = ac.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 5000;
      gain.connect(lp);
      lp.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume();
  } catch (e) { /* no audio available */ }
}

export function crackle(level, fade = 0.12) {
  try {
    if (!ac) return;
    if (!src) {
      src = ac.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(gain);
      src.start();
    }
    gain.gain.setTargetAtTime(level, ac.currentTime, fade);
  } catch (e) { /* ignore */ }
}

export function stopCrackle() {
  try {
    if (!src) return;
    gain.gain.setTargetAtTime(0, ac.currentTime, 0.05);
    const s = src;
    src = null;
    setTimeout(() => {
      try { s.stop(); } catch (e) { /* already stopped */ }
      if (!src) ac.suspend().catch(() => {}); // release the audio device while the song plays
    }, 400);
  } catch (e) { /* ignore */ }
}

export function thump() {
  try {
    if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.18);
    g.gain.setValueAtTime(0.5, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + 0.3);
  } catch (e) { /* ignore */ }
}
