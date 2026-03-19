const audioContext = new AudioContext()

export type BiomeType = 'dungeon' | 'ice' | 'fire' | 'forest' | 'underwater'

class AmbientSoundManager {
  private currentBiome: BiomeType | null = null
  private ambientLoop: number | null = null
  private volumeNode: GainNode
  private isPlaying = false

  constructor() {
    this.volumeNode = audioContext.createGain()
    this.volumeNode.gain.value = 0.15
    this.volumeNode.connect(audioContext.destination)
  }

  private createDungeonAmbience() {
    const drip = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const filter = audioContext.createBiquadFilter()
      
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'sine'
      osc.frequency.value = 1200
      filter.type = 'lowpass'
      filter.frequency.value = 2000
      
      gain.gain.setValueAtTime(0.08, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 0.3)
    }

    const echo = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const filter = audioContext.createBiquadFilter()
      
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'triangle'
      osc.frequency.value = 80 + Math.random() * 40
      filter.type = 'lowpass'
      filter.frequency.value = 300
      
      gain.gain.setValueAtTime(0.05, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 2)
    }

    return () => {
      if (Math.random() < 0.3) drip()
      if (Math.random() < 0.1) echo()
    }
  }

  private createIceAmbience() {
    const windGust = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const filter = audioContext.createBiquadFilter()
      
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'sawtooth'
      osc.frequency.value = 60 + Math.random() * 80
      filter.type = 'highpass'
      filter.frequency.value = 200
      
      gain.gain.setValueAtTime(0.06, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 1.5)
    }

    const iceCreak = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      
      osc.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'square'
      osc.frequency.setValueAtTime(800, audioContext.currentTime)
      osc.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.2)
      
      gain.gain.setValueAtTime(0.04, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 0.2)
    }

    return () => {
      if (Math.random() < 0.4) windGust()
      if (Math.random() < 0.15) iceCreak()
    }
  }

  private createFireAmbience() {
    const crackle = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const filter = audioContext.createBiquadFilter()
      
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'square'
      osc.frequency.value = 200 + Math.random() * 400
      filter.type = 'highpass'
      filter.frequency.value = 500
      
      gain.gain.setValueAtTime(0.05, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 0.1)
    }

    const roar = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const filter = audioContext.createBiquadFilter()
      
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'sawtooth'
      osc.frequency.value = 100 + Math.random() * 50
      filter.type = 'lowpass'
      filter.frequency.value = 600
      
      gain.gain.setValueAtTime(0.07, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 1)
    }

    return () => {
      if (Math.random() < 0.5) crackle()
      if (Math.random() < 0.2) roar()
    }
  }

  private createForestAmbience() {
    const bird = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      
      osc.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'sine'
      osc.frequency.setValueAtTime(800 + Math.random() * 600, audioContext.currentTime)
      osc.frequency.setValueAtTime(1200 + Math.random() * 400, audioContext.currentTime + 0.05)
      
      gain.gain.setValueAtTime(0.06, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 0.3)
    }

    const rustling = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const filter = audioContext.createBiquadFilter()
      
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'sawtooth'
      osc.frequency.value = 400 + Math.random() * 200
      filter.type = 'bandpass'
      filter.frequency.value = 1000
      
      gain.gain.setValueAtTime(0.04, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 0.4)
    }

    return () => {
      if (Math.random() < 0.2) bird()
      if (Math.random() < 0.3) rustling()
    }
  }

  private createUnderwaterAmbience() {
    const bubble = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      
      osc.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'sine'
      osc.frequency.setValueAtTime(300 + Math.random() * 200, audioContext.currentTime)
      osc.frequency.exponentialRampToValueAtTime(600 + Math.random() * 300, audioContext.currentTime + 0.2)
      
      gain.gain.setValueAtTime(0.05, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 0.3)
    }

    const deepRumble = () => {
      const osc = audioContext.createOscillator()
      const gain = audioContext.createGain()
      const filter = audioContext.createBiquadFilter()
      
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.volumeNode)
      
      osc.type = 'sine'
      osc.frequency.value = 50 + Math.random() * 30
      filter.type = 'lowpass'
      filter.frequency.value = 200
      
      gain.gain.setValueAtTime(0.08, audioContext.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2)
      
      osc.start(audioContext.currentTime)
      osc.stop(audioContext.currentTime + 2)
    }

    return () => {
      if (Math.random() < 0.4) bubble()
      if (Math.random() < 0.15) deepRumble()
    }
  }

  setBiome(biome: BiomeType) {
    if (this.currentBiome === biome && this.isPlaying) return
    
    this.stop()
    this.currentBiome = biome
    
    if (this.isPlaying) {
      this.start()
    }
  }

  start() {
    if (this.isPlaying || !this.currentBiome) return
    
    this.isPlaying = true
    
    let ambientGenerator: () => void
    
    switch (this.currentBiome) {
      case 'dungeon':
        ambientGenerator = this.createDungeonAmbience()
        break
      case 'ice':
        ambientGenerator = this.createIceAmbience()
        break
      case 'fire':
        ambientGenerator = this.createFireAmbience()
        break
      case 'forest':
        ambientGenerator = this.createForestAmbience()
        break
      case 'underwater':
        ambientGenerator = this.createUnderwaterAmbience()
        break
      default:
        ambientGenerator = this.createDungeonAmbience()
    }
    
    const playAmbient = () => {
      if (this.isPlaying) {
        ambientGenerator()
        this.ambientLoop = window.setTimeout(playAmbient, 800 + Math.random() * 1200)
      }
    }
    
    playAmbient()
  }

  stop() {
    this.isPlaying = false
    if (this.ambientLoop !== null) {
      clearTimeout(this.ambientLoop)
      this.ambientLoop = null
    }
  }

  setVolume(volume: number) {
    this.volumeNode.gain.value = Math.max(0, Math.min(1, volume))
  }
}

export const ambientSoundManager = new AmbientSoundManager()
