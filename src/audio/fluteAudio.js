// Client-side Vrindavan bansuri audio controller.
// Uses the local public-domain bansuri recording (public/assets/audio/bansuri-public-domain.mp3)
// with explicit user-gesture playback, mute preservation, and zero autoplay on load.

const TRACK_SRC = './assets/audio/bansuri-public-domain.mp3'

class VrindavanAudioEngine {
  constructor() {
    this.ctx = null
    this.master = null
    this.delayNode = null
    this.track = null
    this.enabled = false
    this.muted = false
    this.synthTimer = null
    this.phraseIndex = 0
  }

  ensureTrack() {
    if (typeof document === 'undefined') return null
    if (this.track && document.body.contains(this.track)) return this.track

    const existing = document.getElementById('vrindavan-bansuri-track')
    const track = existing || document.createElement('audio')
    if (!existing) {
      track.id = 'vrindavan-bansuri-track'
      track.src = TRACK_SRC
      track.preload = 'auto'
      track.loop = true
      track.volume = 0.78
      track.setAttribute('playsinline', '')
      track.setAttribute('aria-hidden', 'true')
      track.style.display = 'none'
      document.body.appendChild(track)
    }
    track.muted = this.muted
    this.track = track
    return track
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (this.ctx) return this.ctx
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null

    const ctx = new AudioCtx()
    const master = ctx.createGain()
    master.gain.value = this.muted ? 0.0001 : 0.28
    master.connect(ctx.destination)

    const delay = ctx.createDelay(1.0)
    delay.delayTime.value = 0.34
    const feedback = ctx.createGain()
    feedback.gain.value = 0.24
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

  async enable({ restart = false } = {}) {
    const track = this.ensureTrack()
    const ctx = this.ensureContext()
    if (!track) return false

    if (restart) {
      try {
        track.currentTime = 0
      } catch {
        // ignore seek before metadata
      }
    }

    track.volume = 0.78
    track.muted = this.muted

    // Call play() immediately within the user gesture stack before any awaits
    const playPromise = track.play()
    if (ctx?.state === 'suspended') {
      ctx.resume().catch(() => {})
    }

    try {
      await playPromise
      this.enabled = true
      this.stopSynthFallback()
      return true
    } catch (err) {
      this.enabled = false
      throw err
    }
  }

  disable() {
    this.enabled = false
    this.stopSynthFallback()
    if (this.track) {
      this.track.pause()
    }
  }

  async replay() {
    return this.enable({ restart: true })
  }

  setMuted(value) {
    this.muted = Boolean(value)
    if (this.track) {
      this.track.muted = this.muted
    }
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime
      this.master.gain.cancelScheduledValues(now)
      this.master.gain.setTargetAtTime(this.muted ? 0.0001 : 0.28, now, 0.06)
    }
  }

  playSynthNote(freq, start, duration) {
    if (!this.ctx || !this.master || !this.enabled || this.muted) return
    const ctx = this.ctx
    const main = ctx.createOscillator()
    const breath = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const env = ctx.createGain()

    main.type = 'sine'
    main.frequency.setValueAtTime(freq, start)
    breath.type = 'triangle'
    breath.frequency.setValueAtTime(freq * 2, start)
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1550, start)

    const airGain = ctx.createGain()
    airGain.gain.value = 0.14

    env.gain.setValueAtTime(0.0001, start)
    env.gain.exponentialRampToValueAtTime(0.06, start + 0.14)
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration)

    main.connect(filter)
    breath.connect(airGain)
    airGain.connect(filter)
    filter.connect(env)
    env.connect(this.master)
    if (this.delayNode) env.connect(this.delayNode)

    main.start(start)
    breath.start(start)
    main.stop(start + duration + 0.04)
    breath.stop(start + duration + 0.04)
  }

  startSynthFallback() {
    if (this.synthTimer || !this.ctx) return
    const phrases = [
      [587.33, 659.25, 739.99, 880.0, 739.99, 659.25],
      [880.0, 987.77, 1174.66, 987.77, 880.0, 739.99, 587.33],
    ]
    const playPhrase = () => {
      if (!this.enabled || !this.ctx) return
      const notes = phrases[this.phraseIndex % phrases.length]
      this.phraseIndex += 1
      const base = this.ctx.currentTime + 0.08
      notes.forEach((f, i) => this.playSynthNote(f, base + i * 0.82, 1.05))
    }
    playPhrase()
    this.synthTimer = window.setInterval(playPhrase, 6400)
  }

  stopSynthFallback() {
    if (this.synthTimer) {
      window.clearInterval(this.synthTimer)
      this.synthTimer = null
    }
  }

  playChime() {
    if (!this.enabled || this.muted || !this.ctx || !this.master) return
    const now = this.ctx.currentTime + 0.02
    ;[880, 1174.66, 1318.51].forEach((freq, i) => {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.09)
      gain.gain.setValueAtTime(0.0001, now + i * 0.09)
      gain.gain.exponentialRampToValueAtTime(0.032, now + i * 0.09 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.65)
      osc.connect(gain)
      gain.connect(this.master)
      if (this.delayNode) gain.connect(this.delayNode)
      osc.start(now + i * 0.09)
      osc.stop(now + i * 0.09 + 0.7)
    })
  }

  playSparkle() {
    if (!this.enabled || this.muted || !this.ctx || !this.master) return
    const now = this.ctx.currentTime + 0.02
    ;[1046.5, 1318.51, 1567.98, 2093.0].forEach((freq, i) => {
      const osc = this.ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now + i * 0.06)
      gain.gain.setValueAtTime(0.0001, now + i * 0.06)
      gain.gain.exponentialRampToValueAtTime(0.022, now + i * 0.06 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.4)
      osc.connect(gain)
      gain.connect(this.master)
      osc.start(now + i * 0.06)
      osc.stop(now + i * 0.06 + 0.44)
    })
  }

  destroy() {
    this.disable()
    if (this.track) {
      this.track.remove()
      this.track.src = ''
      this.track = null
    }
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
