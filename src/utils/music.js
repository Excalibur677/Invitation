const audio = typeof Audio !== 'undefined' ? new Audio('/music/bgm.mp3') : null
if (audio) { audio.loop = true; audio.volume = 0.5 }
const subs = new Set()
const emit = () => subs.forEach((f) => f(!!audio && !audio.paused))

export const subscribe = (f) => { subs.add(f); return () => subs.delete(f) }
export const isPlaying = () => !!audio && !audio.paused
export const startMusic = () => { audio?.play().then(emit).catch(() => {}) }
export const toggleMusic = () => { if (!audio) return; audio.paused ? startMusic() : (audio.pause(), emit()) }
