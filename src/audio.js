// Deshi Ludu audio: synthesized music + sound effects (Web Audio, no audio files) and spoken announcements.
const AU = (() => {
  const KEY = 'deshiLudu.audio';
  let S = { music: true, sfx: true, voice: true };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  let ctx = null, master, musicBus, sfxBus, noiseBuf, timer = null, step = 0, nextT = 0, duckUntil = 0;
  const MUSIC_VOL = 0.2;
  const D4 = 293.66, hz = n => D4 * Math.pow(2, n / 12);

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = S.music ? MUSIC_VOL : 0; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.7; sfxBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    startMusic();
  }

  /* ---------- instruments ---------- */
  function env(g, t, a, peak, dur) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }
  function tone(f, t, dur, type, vol, dest, f2) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    env(g, t, 0.008, vol, dur); o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.05);
  }
  // plucked string (ektara / dotara-like)
  function pluck(f, t, vol, dest, dur = 0.7) {
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    o1.type = 'sawtooth'; o2.type = 'triangle'; o1.frequency.value = f; o2.frequency.value = f * 2.003;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t); lp.frequency.exponentialRampToValueAtTime(f * 1.2, t + dur);
    env(g, t, 0.004, vol, dur);
    o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(dest);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  // tabla / dhol-like drum: pitch drop
  function drum(t, f0, f1, dur, vol, dest) { tone(f0, t, dur, 'sine', vol, dest, f1); }
  function noise(t, dur, vol, freq, q, dest, type = 'bandpass', f2) {
    const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; bp.type = type; bp.frequency.setValueAtTime(freq, t); bp.Q.value = q;
    if (f2) bp.frequency.exponentialRampToValueAtTime(f2, t + dur);
    env(g, t, 0.003, vol, dur); s.connect(bp); bp.connect(g); g.connect(dest);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  function bell(f, t, vol, dest) { tone(f, t, 0.9, 'sine', vol, dest); tone(f * 2.76, t, 0.35, 'sine', vol * 0.35, dest); }

  /* ---------- background music: folk loop, 96 bpm, 8th-note steps ---------- */
  const SD = 60 / 96 / 2;
  const MEL = [0, null, 4, 7, 9, null, 7, 4, 5, 4, 2, null, 0, null, null, null,
               7, null, 9, 12, 9, 7, 5, 4, 2, 4, 5, 4, 2, null, 0, null,
               12, null, 11, 9, 7, null, 9, 7, 5, 4, 5, 7, 4, null, 2, null,
               0, 2, 4, 2, 0, null, -3, null, -5, null, -3, -1, 0, null, null, null];
  const TAB = 'L.HHL.H.';   // L = dha (low), H = na/tin (high)
  function schedStep(t, i) {
    const n = MEL[i % MEL.length];
    if (n !== null) pluck(hz(n), t, 0.33, musicBus, 0.55);
    if (i % 8 === 0) pluck(hz(-12), t, 0.28, musicBus, 1.4);          // drone D3
    if (i % 8 === 4) pluck(hz(-5), t, 0.18, musicBus, 1.0);           // A3
    const k = TAB[i % 8];
    if (k === 'L') drum(t, 140, 55, 0.35, 0.55, musicBus);
    if (k === 'H') { drum(t, 620, 480, 0.12, 0.18, musicBus); noise(t, 0.05, 0.08, 3500, 3, musicBus); }
  }
  function tick() {
    if (!ctx) return;
    while (nextT < ctx.currentTime + 0.2) { schedStep(nextT, step++); nextT += SD; }
  }
  function startMusic() {
    if (!ctx || timer || !S.music) return;
    nextT = ctx.currentTime + 0.1; step = 0;
    timer = setInterval(tick, 50);
  }
  function stopMusic() { clearInterval(timer); timer = null; }
  function duck(sec) {
    if (!ctx || !S.music) return;
    const t = ctx.currentTime, g = musicBus.gain;
    duckUntil = Math.max(duckUntil, t + sec);
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0.015, t + 0.15);
    g.setValueAtTime(0.015, duckUntil); g.linearRampToValueAtTime(MUSIC_VOL, duckUntil + 0.8);
  }

  /* ---------- sound effects ---------- */
  const FX = {
    click(t) { tone(1200, t, 0.04, 'triangle', 0.15, sfxBus); },
    roll(t) {
      for (let i = 0; i < 7; i++) { const u = t + i * 0.055 + Math.random() * 0.02; noise(u, 0.04, 0.5, 1800 + Math.random() * 1500, 4, sfxBus); tone(500 + Math.random() * 400, u, 0.03, 'square', 0.05, sfxBus); }
      drum(t + 0.42, 260, 120, 0.12, 0.5, sfxBus);
    },
    move(t, n = 1) {
      for (let i = 0; i < Math.min(n, 6); i++) { const u = t + i * 0.06; tone(950 - i * 40, u, 0.05, 'triangle', 0.3, sfxBus, 600); noise(u, 0.02, 0.15, 2500, 2, sfxBus); }
    },
    six(t) { bell(hz(19), t, 0.35, sfxBus); bell(hz(24), t + 0.12, 0.35, sfxBus); },
    triple(t) { [24, 19, 12].forEach((n, k) => bell(hz(n), t + k * 0.16, 0.3, sfxBus)); tone(220, t + 0.5, 0.5, 'sawtooth', 0.12, sfxBus, 110); },
    cancel(t) { tone(170, t, 0.45, 'sawtooth', 0.18, sfxBus, 85); tone(175, t + 0.02, 0.45, 'square', 0.06, sfxBus, 88); },
    invalid(t) { drum(t, 180, 90, 0.12, 0.4, sfxBus); },
    capture(t) {
      noise(t, 0.35, 0.5, 400, 1.5, sfxBus, 'bandpass', 3000);
      drum(t + 0.25, 320, 50, 0.4, 0.8, sfxBus);
      tone(880, t + 0.3, 0.35, 'square', 0.12, sfxBus, 220);
    },
    formed(t) { pluck(hz(7), t, 0.5, sfxBus); pluck(hz(12), t + 0.1, 0.5, sfxBus); },
    broke(t) { pluck(hz(12), t, 0.45, sfxBus); pluck(hz(5), t + 0.1, 0.45, sfxBus); },
    home(t) { [0, 4, 7, 12, 16].forEach((n, k) => pluck(hz(n + 12), t + k * 0.08, 0.45, sfxBus, 0.9)); bell(hz(31), t + 0.42, 0.25, sfxBus); },
    finish(t) {
      [[0, 0], [4, .12], [7, .24], [12, .36], [7, .6], [12, .72]].forEach(([n, d]) => { tone(hz(n + 12), t + d, 0.3, 'triangle', 0.3, sfxBus); tone(hz(n), t + d, 0.3, 'square', 0.06, sfxBus); });
      [0, .36, .72].forEach(d => drum(t + d, 150, 60, 0.3, 0.6, sfxBus));
    },
    gameover(t) {
      const tune = [[0, 0], [4, .18], [7, .36], [12, .54], [11, .9], [12, 1.08], [16, 1.26], [19, 1.44], [24, 1.8]];
      tune.forEach(([n, d]) => { pluck(hz(n), t + d, 0.5, sfxBus, 0.8); tone(hz(n + 12), t + d, 0.25, 'triangle', 0.2, sfxBus); });
      for (let k = 0; k < 8; k++) drum(t + k * 0.225, k % 2 ? 300 : 140, k % 2 ? 200 : 55, 0.25, 0.5, sfxBus);
      bell(hz(24), t + 1.8, 0.4, sfxBus);
    },
    // Must Kata penalty: its own dramatic music — dhol roll, falling minor line, sad trombone
    mustkata(t) {
      for (let k = 0; k < 6; k++) drum(t + k * 0.11, 110, 45, 0.3, 0.9, sfxBus);
      noise(t, 0.6, 0.25, 200, 0.8, sfxBus, 'lowpass');
      [15, 14, 12, 10, 8, 7, 3, 0].forEach((n, k) => {
        const u = t + 0.7 + k * 0.17;
        tone(hz(n - 12), u, 0.22, 'sawtooth', 0.16, sfxBus); pluck(hz(n), u, 0.35, sfxBus, 0.4);
      });
      [[-5, 2.15], [-6, 2.5], [-7, 2.85]].forEach(([n, d]) => tone(hz(n - 12), t + d, 0.32, 'sawtooth', 0.2, sfxBus, hz(n - 12.4)));
      tone(hz(-20), t + 3.2, 0.9, 'sawtooth', 0.22, sfxBus, hz(-26));
      drum(t + 3.2, 90, 35, 0.8, 1, sfxBus);
    }
  };
  function sfx(name, arg) {
    if (!ctx || !S.sfx || !FX[name]) return;
    const t = ctx.currentTime + 0.02;
    if (name === 'mustkata') duck(4.3); else if (name === 'gameover') duck(2.6); else if (name === 'finish' || name === 'capture') duck(1);
    FX[name](t, arg);
  }

  /* ---------- voice (Android text-to-speech via Capacitor, browser speech as fallback) ---------- */
  let tts = null;
  try {
    if (window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform())
      tts = (window.capacitorTextToSpeech && capacitorTextToSpeech.TextToSpeech) || Capacitor.registerPlugin('TextToSpeech');
  } catch (e) { tts = null; }
  function voice(text, lang, queue) {
    if (!S.voice || !text) return;
    const code = lang === 'en' ? 'en-US' : 'bn-BD';
    if (tts) {
      tts.speak({ text, lang: code, rate: 1.0, pitch: 1.0, volume: 1.0, category: 'playback', queueStrategy: queue ? 1 : 0 })
        .catch(() => { if (code === 'bn-BD') tts.speak({ text, lang: 'bn-IN', queueStrategy: queue ? 1 : 0 }).catch(() => {}); });
      return;
    }
    try {
      const sy = window.speechSynthesis; if (!sy) return;
      if (!queue) sy.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = code;
      const v = sy.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith(code.slice(0, 2)));
      if (v) u.voice = v;
      else if (code !== 'en-US') return;   // no Bangla voice on this device (common on iPhone): stay silent rather than read Bangla in an English voice
      sy.speak(u);
    } catch (e) {}
  }

  function set(k, v) {
    S[k] = v;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    if (k === 'music' && ctx) {
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setValueAtTime(v ? MUSIC_VOL : 0, ctx.currentTime);
      if (v) startMusic(); else stopMusic();
    }
    if (k === 'voice' && !v) { try { tts ? tts.stop() : window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) { ctx.suspend(); stopMusic(); } else { ctx.resume(); startMusic(); }
  });

  return { init, sfx, voice, set, get: k => S[k] };
})();
