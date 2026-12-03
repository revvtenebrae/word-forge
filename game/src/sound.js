// Word Forge — the sound of the forge: tiny synthesized clinks and chimes, no audio files.
// WebAudio only; everything is generated, so the game stays fully offline.
export function createSound() {
  let context = null;
  let on = true;

  function ensure() {
    if (context) return context;
    try {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
    } catch {
      return null;
    }
    return context;
  }

  function tone(frequency, seconds, type, gainValue, delay = 0) {
    if (!on) return;
    const audio = ensure();
    if (!audio) return;
    try {
      const start = audio.currentTime + delay;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(start);
      oscillator.stop(start + seconds + 0.05);
    } catch {
      // Sound is garnish: a failure here never stops the game.
    }
  }

  return {
    get on() {
      return on;
    },
    toggle() {
      on = !on;
      return on;
    },
    click() {
      tone(660, 0.06, 'triangle', 0.08);
    },
    forge() {
      tone(392, 0.12, 'triangle', 0.12);
      tone(523.25, 0.14, 'triangle', 0.12, 0.08);
      tone(783.99, 0.22, 'triangle', 0.1, 0.16);
    },
    clank() {
      tone(180, 0.1, 'square', 0.05);
      tone(120, 0.12, 'square', 0.04, 0.05);
    },
    set() {
      tone(523.25, 0.12, 'sine', 0.12);
      tone(659.25, 0.12, 'sine', 0.12, 0.1);
      tone(783.99, 0.2, 'sine', 0.12, 0.2);
    },
  };
}
