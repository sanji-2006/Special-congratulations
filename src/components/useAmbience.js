import { useCallback, useEffect, useRef, useState } from 'react'
import { MUSIC } from '../media.js'

/* Warm K-drama ballad piano with synthesized hall reverb & soft rain. */
function createReverb(ctx, seconds = 2.4, decay = 2.6) {
  const len = ctx.sampleRate * seconds
  const impulse = ctx.createBuffer(2, len, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch)
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay)
    }
  }
  const convolver = ctx.createConvolver()
  convolver.buffer = impulse
  return convolver
}

function playPianoNote(ctx, dest, freq, time, duration, volume = 0.05) {
  const osc1 = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  osc1.type = 'triangle'
  osc1.frequency.setValueAtTime(freq, time)
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(freq * 2, time)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(freq * 4.5, time)
  filter.frequency.exponentialRampToValueAtTime(Math.max(260, freq * 1.4), time + duration * 0.7)

  gain.gain.setValueAtTime(0.0001, time)
  gain.gain.linearRampToValueAtTime(volume, time + 0.025)
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)

  const overGain = ctx.createGain()
  overGain.gain.value = 0.22

  osc1.connect(filter)
  osc2.connect(overGain).connect(filter)
  filter.connect(gain).connect(dest)

  osc1.start(time)
  osc2.start(time)
  osc1.stop(time + duration + 0.05)
  osc2.stop(time + duration + 0.05)
}

export default function useAmbience() {
  const [on, setOn] = useState(false)
  const ctxRef = useRef(null)
  const timer = useRef(null)
  const file = useRef(null)

  const stop = useCallback(() => {
    file.current?.pause()
    file.current = null
    clearInterval(timer.current)
    timer.current = null
    ctxRef.current?.close()
    ctxRef.current = null
  }, [])

  const start = useCallback(() => {
    if (ctxRef.current || file.current) return true
    if (MUSIC) {
      const a = new Audio(MUSIC)
      a.loop = true
      a.volume = 0.38
      file.current = a
      a.play().catch(() => { if (file.current === a) { stop(); setOn(false) } })
      return true
    }
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return false
    const ctx = new Ctx()
    ctxRef.current = ctx
    ctx.resume()

    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, ctx.currentTime)
    master.gain.exponentialRampToValueAtTime(0.9, ctx.currentTime + 1.8)
    master.connect(ctx.destination)

    const dry = ctx.createGain()
    dry.gain.value = 0.55
    dry.connect(master)

    const reverb = createReverb(ctx, 2.6, 2.8)
    const wet = ctx.createGain()
    wet.gain.value = 0.45
    reverb.connect(wet).connect(master)

    const bus = ctx.createGain()
    bus.connect(dry)
    bus.connect(reverb)

    // Gentle rain ambience
    const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    const rain = ctx.createBufferSource()
    rain.buffer = noise
    rain.loop = true
    const rainFilter = ctx.createBiquadFilter()
    rainFilter.frequency.value = 520
    const rainGain = ctx.createGain()
    rainGain.gain.value = 0.007
    rain.connect(rainFilter).connect(rainGain).connect(master)
    rain.start()

    // Emotional K-drama ballad in F major: Fmaj7 -> C/E -> Dm7 -> Bbmaj7
    const chords = [
      [174.61, 261.63, 329.63, 440.0], // Fmaj7
      [164.81, 261.63, 392.0, 493.88], // C/E
      [146.83, 220.0, 261.63, 349.23], // Dm7
      [116.54, 233.08, 293.66, 349.23], // Bbmaj7
    ]
    const melody = [
      523.25, 440.0, 392.0, 440.0, 523.25, 0, 440.0, 0,
      493.88, 392.0, 349.23, 392.0, 440.0, 0, 392.0, 0,
      349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0, 0,
      466.16, 440.0, 392.0, 349.23, 329.63, 349.23, 0, 0,
    ]

    let step = 0
    const play = () => {
      const idx = step++ % melody.length
      const t = ctx.currentTime

      if (idx % 8 === 0) {
        const chord = chords[(idx / 8) % chords.length]
        chord.forEach((freq, i) => {
          playPianoNote(ctx, bus, freq, t + i * 0.06, 3.6, 0.028)
        })
      }

      const note = melody[idx]
      if (note) {
        playPianoNote(ctx, bus, note, t, 2.2, 0.055)
      }
    }

    play()
    timer.current = setInterval(() => { if (!document.hidden) play() }, 580)
    return true
  }, [stop])

  useEffect(() => {
    const vis = () => {
      const player = file.current || ctxRef.current
      if (!player) return
      if (document.hidden) file.current ? player.pause() : player.suspend()
      else file.current ? player.play().catch(() => {}) : player.resume()
    }
    document.addEventListener('visibilitychange', vis)
    return () => { document.removeEventListener('visibilitychange', vis); stop() }
  }, [stop])

  const toggle = useCallback(() => {
    if (on) { stop(); setOn(false) } else if (start()) setOn(true)
  }, [on, start, stop])

  const ensureOn = useCallback(() => {
    if (!on && start()) setOn(true)
  }, [on, start])

  return [on, toggle, ensureOn]
}
