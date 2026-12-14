// Pure client-side Web Audio API Bansuri flute & gentle storybook SFX engine.
// Audio stays completely silent until the visitor explicitly enables it.

class VrindavanAudioEngine {
  constructor() {
    this.ctx = null
    this.master = null
    this.delayNode = null
    this.droneGain = null
    this.loopTimer = null
    this.enabled = false
    this.phraseIndex = 0
  }

  ensureContext() {
    if (this.ctx) return this.ctx
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null

    const ctx = new AudioCtx()
    const master = ctx.createGain()
    master.gain.value = 0.0001
    master.connect(ctx.destination)

    // Soft echo bus to give the flute open-air Vrindavan river warmth
    const delay = ctx.createDelay(1.0)
    delay.delayTime.value = 0.34
    const feedback = ctx.createGain()
    feedback.gain.value = 0.28
    const echoFilter = ctx.createBiquadFilter()
    echoFilter.type = 'lowpass'
    echoFilter.frequency.value = 1450

    delay.connect(echoFilter)
    echoFilter.connect(feedback)
    feedback.connect(delay)
    echoFilter.connect(master)

    this.ctx = ctx
    this.master = master
    this.delayNode = delay
    return ctx
  }

  startDrone() {
    if (!this.ctx || !this.master || this.droneOscs) return
    const now = this.ctx.currentTime
    const droneGain = this.ctx.createGain()
    droneGain.gain.setValueAtTime(0.0001, now)
    droneGain.gain.exponentialRampToValueAtTime(0.022, now + 1.8)

    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 420
    droneGain.connect(filter)
    filter.connect(this.master)

    // Soft Sa - Pa fifth drone (D3 & A3)
    const freqs = [146.83, 220.0]
    this.droneOscs = freqs.map((freq) => {
      const osc = this.ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      osc.connect(droneGain)
      osc.start(now)
      return osc
    })
    this.droneGain = droneGain
  }

  stopDrone() {
    if (!this.droneOscs || !this.ctx) return
    const now = this.ctx.currentTime
    if (this.droneGain) {
      this.droneGain.gain.cancelScheduledValues(now)
      this.droneGain.gain.setValueAtTime(Math.max(this.droneGain.gain.value, 0.0001), now)
      this.droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)
    }
    const oscs = this.droneOscs
    this.droneOscs = null
    this.droneGain = null
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop()
        } catch {
          // ignore already stopped
        }
      })
    }, 520)
  }

  playFluteNote(freq, start, duration, peak = 0.068) {
    if (!this.ctx || !this.master || !this.enabled) return
    const ctx = this.ctx

    // Warm fundamental + gentle breathy octave harmonic
    const main = ctx.createOscillator()
    const air = ctx.createOscillator()
    const vibrato = ctx.createOscillator()
    const vibratoGain = ctx.createGain()
    const toneFilter = ctx.createBiquadFilter()
    const env = ctx.createGain()

    main.type = 'sine'
    main.frequency.setValueAtTime(freq * 0.992, start)
    main.frequency.exponentialRampToValueAtTime(freq, start + 0.09)

    air.type = 'triangle'
    air.frequency.setValueAtTime(freq * 2, start)

    vibrato.type = 'sine'
    vibrato.frequency.setValueAtTime(4.8, start)
    vibratoGain.gain.setValueAtTime(0, start)
    vibratoGain.gain.linearRampToValueAtTime(freq * 0.007, start + Math.min(0.42, duration * 0.45))

    vibrato.connect(vibratoGain)
    vibratoGain.connect(main.frequency)

    toneFilter.type = 'lowpass'
    toneFilter.frequency.setValueAtTime(1650, start)

    const airGain = ctx.createGain()
    airGain.gain.value = 0.16

    env.gain.setValueAtTime(0.0001, start)
    env.gain.exponentialRampToValueAtTime(peak, start + 0.14)
    env.gain.exponentialRampToValueAtTime(peak * 0.72, start + duration * 0.7)
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration)

    main.connect(toneFilter)
    air.connect(airGain)
    airGain.connect(toneFilter)
    toneFilter.connect(env)

    env.connect(this.master)
    if (this.delayNode) env.connect(this.delayNode)

    main.start(start)
    air.start(start)
    vibrato.start(start)
    const stopAt = start + duration + 0.04
    main.stop(stopAt)
    air.stop(stopAt)
    vibrato.stop(stopAt)
  }

  playNextPhrase() {
    if (!this.ctx || !this.enabled) return
    // Peaceful Raga Bhupali / pentatonic flute phrases in D (D5, E5, F#5, A5, B5, D6)
    const phrases = [
      [
        { f: 587.33, d: 0.9, t: 0.0 },
        { f: 659.25, d: 0.85, t: 0.78 },
        { f: 739.99, d: 1.05, t: 1.52 },
        { f: 880.0, d: 1.35, t: 2.45 },
        { f: 739.99, d: 0.9, t: 3.72 },
        { f: 659.25, d: 1.25, t: 4.5 },
      ],
      [
        { f: 880.0, d: 0.95, t: 0.0 },
        { f: 987.77, d: 0.9, t: 0.85 },
        { f: 1174.66, d: 1.35, t: 1.65 },
        { f: 987.77, d: 0.85, t: 2.9 },
        { f: 880.0, d: 1.05, t: 3.65 },
        { f: 739.99, d: 0.85, t: 4.6 },
        { f: 587.33, d: 1.45, t: 5.35 },
      ],
      [
        { f: 659.25, d: 0.9, t: 0.0 },
        { f: 739.99, d: 0.85, t: 0.8 },
        { f: 880.0, d: 1.1, t: 1.55 },
        { f: 739.99, d: 0.8, t: 2.58 },
        { f: 659.25, d: 0.9, t: 3.3 },
        { f: 587.33, d: 1.5, t: 4.15 },
      ],
    ]

    const phrase = phrases[this.phraseIndex % phrases.length]
    this.phraseIndex += 1
    const base = this.ctx.currentTime + 0.08
    phrase.forEach((n) => this.playFluteNote(n.f, base + n.t, n.d))
  }

  async enable() {
    const ctx = this.ensureContext()
    if (!ctx) return false
    if (ctx.state === 'suspended') {
      await ctx.resume()
    }
    this.enabled = true
    const now = ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now)
    this.master.gain.exponentialRampToValueAtTime(0.85, now + 0.5)

    this.startDrone()
    this.playNextPhrase()
    if (this.loopTimer) window.clearInterval(this.loopTimer)
    this.loopTimer = window.setInterval(() => this.playNextPhrase(), 7200)
    return true
  }

  disable() {
    this.enabled = false
    if (this.loopTimer) {
      window.clearInterval(this.loopTimer)
      this.loopTimer = null
    }
    this.stopDrone()
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime
      this.master.gain.cancelScheduledValues(now)
      this.master.gain.setValueAtTime(Math.max(this.master.gain.value, 0.0001), now)
      this.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35)
    }
  }

  // Subtle local SFX (always gated on this.enabled)
  playChime() {
    if (!this.enabled || !this.ctx || !this.master) return
    const now = this.ctx.currentTime + 0.02
    const notes = [880, 1174.66, 1318.51]
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.09)
      gain.gain.setValueAtTime(0.0001, now + i * 0.09)
      gain.gain.exponentialRampToValueAtTime(0.038, now + i * 0.09 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.7)
      osc.connect(gain)
      gain.connect(this.master)
      if (this.delayNode) gain.connect(this.delayNode)
      osc.start(now + i * 0.09)
      osc.stop(now + i * 0.09 + 0.75)
    })
  }

  playSparkle() {
    if (!this.enabled || !this.ctx || !this.master) return
    const now = this.ctx.currentTime + 0.02
    const notes = [1046.5, 1318.51, 1567.98, 2093.0]
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now + i * 0.06)
      gain.gain.setValueAtTime(0.0001, now + i * 0.06)
      gain.gain.exponentialRampToValueAtTime(0.025, now + i * 0.06 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.42)
      osc.connect(gain)
      gain.connect(this.master)
      osc.start(now + i * 0.06)
      osc.stop(now + i * 0.06 + 0.46)
    })
  }

  destroy() {
    this.disable()
    if (this.ctx) {
      const c = this.ctx
      this.ctx = null
      window.setTimeout(() => {
        try {
          c.close()
        } catch {
          // ignore
        }
      }, 450)
    }
  }
}

export const vrindavanAudio = new VrindavanAudioEngine()
