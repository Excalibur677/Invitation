import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { invite } from '../data/invite'
import { startMusic } from '../utils/music'

const pleats =
  'repeating-linear-gradient(90deg, rgba(0,0,0,.35) 0px, rgba(0,0,0,0) 18px, rgba(255,255,255,.07) 34px, rgba(0,0,0,0) 48px)'
const tint =
  'linear-gradient(180deg, rgba(90,27,63,.62) 0%, rgba(74,22,51,.5) 55%, rgba(53,16,42,.72) 100%)'

function Panel({ side, opening, reduce, onDone }) {
  const left = side === 'left'
  return (
    <motion.div
      className="absolute top-0 h-full w-[50.5%] overflow-hidden"
      style={{
        [left ? 'left' : 'right']: 0,
        transformOrigin: left ? 'left center' : 'right center',
        [left ? 'borderRight' : 'borderLeft']: '2px solid #c9a45c',
      }}
      animate={{ scaleX: opening ? 0.22 : 1, opacity: opening ? 0 : 1 }}
      transition={{
        scaleX: { duration: reduce ? 0.2 : 1.9, ease: [0.65, 0, 0.35, 1] },
        opacity: { duration: reduce ? 0.2 : 1, delay: reduce ? 0 : 1.1 },
      }}
      onAnimationComplete={() => opening && onDone?.()}
    >
      <img
        src="/photos/rings.webp"
        alt=""
        className={`absolute top-0 h-[125%] w-screen max-w-none object-cover ${left ? 'left-0' : 'right-0'}`}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: `${pleats}, ${tint}`, boxShadow: 'inset 0 0 60px rgba(0,0,0,.45)' }}
      />
    </motion.div>
  )
}

export default function CurtainIntro({ onOpened }) {
  const [opening, setOpening] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-ink">
      <Panel side="left" opening={opening} reduce={reduce} />
      <Panel side="right" opening={opening} reduce={reduce} onDone={onOpened} />

      <motion.div
        className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#e3c27a] to-[#8a6a2b] shadow-lg"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ delay: reduce ? 0 : 1.3, duration: 0.6 }}
      />

      <motion.div
        className="pointer-events-none absolute inset-x-0 top-[9%] px-4 text-center font-script text-5xl text-gold drop-shadow-[0_2px_10px_rgba(0,0,0,.8)] sm:text-7xl"
        animate={{ opacity: opening ? 0 : 1, y: opening ? -24 : 0 }}
        transition={{ duration: reduce ? 0.2 : 1.6, delay: reduce ? 0 : 0.4 }}
      >
        {invite.groom} <span className="font-serif text-3xl italic text-paper/90">&amp;</span> {invite.bride}
      </motion.div>

      <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-[8vh]">
        <motion.div
          className="flex flex-col items-center gap-4"
          animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.15 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs uppercase tracking-[0.4em] text-gold drop-shadow">You are invited</p>
          <motion.button
            type="button"
            aria-label="Open invitation"
            onClick={() => { startMusic(); setOpening(true) }}
            className="pointer-events-auto grid h-24 w-24 cursor-pointer place-items-center rounded-full border-2 border-[#f0d9a0] bg-gradient-to-br from-[#e3c27a] via-[#c9a45c] to-[#8a6a2b] text-wine shadow-2xl"
            animate={{ boxShadow: ['0 0 0 0 rgba(201,164,92,.55)', '0 0 0 22px rgba(201,164,92,0)'] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeOut' }}
            whileTap={{ scale: 0.94 }}
          >
            <span className="font-script text-3xl leading-none">{invite.initials}</span>
          </motion.button>
          <motion.p
            className="text-sm uppercase tracking-[0.35em] text-paper/90 drop-shadow"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.4 }}
          >
            Tap to open
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}



