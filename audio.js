/**
 * The Wrong-Address Dabba — Optional Web Audio Synthesizer
 * Zero external audio files. Sound starts OFF by default and only initializes
 * after explicit user consent and interaction.
 */

(function (global) {
  "use strict";

  let audioCtx = null;
  let soundEnabled = false;

  function ensureContext() {
    if (!soundEnabled) return null;
    try {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) {
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    } catch (_err) {
      return null;
    }
  }

  function playTone(freq, duration, type, volume, delay) {
    const ctx = ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + (delay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.08, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_err) {
      // Gracefully ignore restricted audio contexts
    }
  }

  const DabbaAudio = {
    isEnabled: function () {
      return soundEnabled;
    },

    setEnabled: function (nextState) {
      soundEnabled = Boolean(nextState);
      if (soundEnabled) {
        ensureContext();
        this.playSteelClink();
      }
      return soundEnabled;
    },

    playSteelClink: function () {
      playTone(1320, 0.18, "triangle", 0.06, 0);
      playTone(1980, 0.14, "sine", 0.04, 0.02);
    },

    playLidOpen: function () {
      playTone(540, 0.09, "sine", 0.06, 0);
      playTone(880, 0.18, "triangle", 0.05, 0.04);
      playTone(1480, 0.15, "sine", 0.03, 0.06);
    },

    playBicycleBell: function () {
      playTone(1568, 0.16, "sine", 0.06, 0);
      playTone(1568, 0.18, "sine", 0.06, 0.14);
    },

    playDeliveryComplete: function () {
      playTone(523.25, 0.16, "triangle", 0.06, 0);
      playTone(659.25, 0.16, "triangle", 0.06, 0.09);
      playTone(783.99, 0.22, "triangle", 0.07, 0.18);
      playTone(1046.5, 0.32, "sine", 0.06, 0.27);
    },

    playLockedTap: function () {
      playTone(190, 0.08, "sine", 0.05, 0);
    },

    playMouseSqueak: function () {
      const ctx = ensureContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1400, now);
        osc.frequency.exponentialRampToValueAtTime(2200, now + 0.07);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      } catch (_err) {
        // Ignore
      }
    }
  };

  global.DABBA_AUDIO = DabbaAudio;
})(window);
