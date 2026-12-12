import { motion, useReducedMotion } from 'framer-motion'
import { invite } from '../data/invite'

const dateFmt = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
})

export default function Hero({ play }) {
  const reduce = useReducedMotion()

  const rise = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 28, filter: reduce ? 'blur(0px)' : 'blur(8px)' },
    animate: play ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: reduce ? 0.2 : 1.1, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <header id="top" className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-ink text-paper">
      {/* photo with slow settle-in zoom */}
      <motion.img
        src={invite.heroPhoto}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
        initial={{ scale: reduce ? 1 : 1.14 }}
        animate={play ? { scale: 1 } : {}}
        transition={{ duration: reduce ? 0 : 9, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/20 to-ink/95" />

      {/* names */}
      <div className="relative px-6 pt-16 text-center sm:pt-24">
        <motion.p {...rise(0.2)} className="text-xs uppercase tracking-[0.4em] text-gold">
          Together with their families
        </motion.p>

        <h1 className="mt-6 font-script leading-[0.95] text-gold drop-shadow-[0_2px_12px_rgba(0,0,0,.6)]">
          <motion.span {...rise(0.5)} className="block text-7xl sm:text-9xl">
            {invite.groom}
          </motion.span>
          <motion.span {...rise(0.8)} className="block font-serif text-3xl italic text-paper/90 sm:text-5xl">
            &amp;
          </motion.span>
          <motion.span {...rise(1.1)} className="block text-7xl sm:text-9xl">
            {invite.bride}
          </motion.span>
        </h1>
      </div>

      {/* date, city, scroll cue */}
      <div className="relative px-6 pb-10 text-center">
        <motion.div
          {...rise(1.6)}
          className="mx-auto mb-5 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent"
        />
        <motion.p {...rise(1.7)} className="text-lg uppercase tracking-[0.3em] sm:text-xl">
          {dateFmt.format(new Date(invite.date))}
        </motion.p>
        <motion.p {...rise(1.9)} className="mt-2 text-base tracking-[0.25em] text-paper/80">
          {invite.city}
        </motion.p>

        <motion.a
          href="#story"
          aria-label="Scroll to invitation details"
          {...rise(2.3)}
          className="mt-8 inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.35em] text-gold"
        >
          Scroll
          <motion.span
            className="block h-8 w-px bg-gold"
            animate={reduce ? {} : { scaleY: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ transformOrigin: 'top' }}
          />
        </motion.a>
      </div>
    </header>
  )
}
