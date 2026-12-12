import { useEffect, useState } from 'react'
import { subscribe, isPlaying, toggleMusic } from '../utils/music'

export default function MusicToggle() {
  const [on, setOn] = useState(isPlaying)
  useEffect(() => subscribe(setOn), [])
  return (
    <button
      onClick={toggleMusic}
      aria-label={on ? 'Mute music' : 'Play music'}
      className="fixed bottom-4 right-4 z-30 grid h-11 w-11 place-items-center rounded-full border border-gold bg-ink/80 text-gold backdrop-blur"
    >
      {on ? '♪' : '✕'}
    </button>
  )
}
