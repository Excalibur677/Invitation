import { useState } from 'react'
import { motion } from 'framer-motion'
import Section from './ui/Section'
import { invite } from '../data/invite'

export default function Gallery() {
  const [open, setOpen] = useState(null)
  return (
    <Section id="gallery" className="bg-paper">
      <p className="text-xs uppercase tracking-[0.4em] text-wine/70">Our story so far</p>
      <h2 className="mt-4 font-script text-5xl text-wine sm:text-6xl">Moments</h2>
      <div className="mx-auto mt-10 max-w-3xl columns-2 gap-3 sm:columns-3">
        {invite.gallery.map((n, i) => (
          <motion.button
            key={n}
            onClick={() => setOpen(n)}
            className="mb-3 block w-full overflow-hidden rounded-xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.7 }}
          >
            <img src={`/photos/${n}.webp`} alt="" loading="lazy" className="w-full transition duration-500 hover:scale-105" />
          </motion.button>
        ))}
      </div>
      {open && (
        <div onClick={() => setOpen(null)} className="fixed inset-0 z-40 grid place-items-center bg-black/85 p-4">
          <img src={`/photos/${open}.webp`} alt="" className="max-h-full max-w-full rounded-lg" />
        </div>
      )}
    </Section>
  )
}
