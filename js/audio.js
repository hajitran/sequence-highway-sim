(function (root) {
  'use strict';

  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtx();
      } catch (e) {
        return null;
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur, type, gainVal, endFreq) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal || 0.06, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noiseBurst(dur, gainVal, filterFreq) {
    const ac = ensureCtx();
    if (!ac) return;
    const sampleRate = ac.sampleRate;
    const length = Math.floor(sampleRate * dur);
    const buffer = ac.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    const src = ac.createBufferSource();
    src.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq || 1200;
    filter.Q.value = 1.1;
    const g = ac.createGain();
    g.gain.value = gainVal || 0.05;
    src.connect(filter);
    filter.connect(g);
    g.connect(ac.destination);
    src.start();
  }

  const Audio = {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
    playClick() {
      tone(520, 0.05, 'triangle', 0.035, 340);
    },
    playSystemChime() {
      tone(660, 0.14, 'sine', 0.055, 880);
      setTimeout(() => tone(990, 0.22, 'sine', 0.045, 1180), 90);
    },
    playUpgradeDone() {
      tone(440, 0.16, 'triangle', 0.06, 554);
      setTimeout(() => tone(554, 0.16, 'triangle', 0.06, 659), 110);
      setTimeout(() => tone(880, 0.32, 'sine', 0.065, 880), 220);
    },
    playRadioStatic() {
      noiseBurst(0.26, 0.035, 1650);
    },
    playAnomalyAlert() {
      tone(145, 0.42, 'sawtooth', 0.04, 72);
      setTimeout(() => tone(196, 0.35, 'sawtooth', 0.035, 92), 160);
    },
    playCombatHit() {
      noiseBurst(0.11, 0.075, 420);
      tone(220, 0.12, 'square', 0.05, 65);
    },
    playSmokePuff() {
      noiseBurst(0.32, 0.03, 700);
    },
    playWarningBeep() {
      tone(820, 0.1, 'square', 0.025, 760);
    }
  };

  root.SHGame = root.SHGame || {};
  root.SHGame.Audio = Audio;
})(typeof window !== 'undefined' ? window : globalThis);
