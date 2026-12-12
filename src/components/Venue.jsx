import { useState } from 'react'
import Section from './ui/Section'
import { invite } from '../data/invite'

export default function Venue() {
  const [copied, setCopied] = useState(false)
  const { name, address, mapsUrl } = invite.venue
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${name}, ${address}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return (
    <Section id="venue" className="bg-paper">
      <p className="text-xs uppercase tracking-[0.4em] text-wine/70">Come celebrate with us</p>
      <h2 className="mt-4 font-script text-5xl text-wine sm:text-6xl">The venue</h2>
      <div className="mx-auto mt-10 max-w-md rounded-2xl border border-gold/60 bg-white/40 p-8">
        <h3 className="text-2xl font-semibold text-wine">{name}</h3>
        <p className="mt-2 text-wine/80">{address}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={copy} className="rounded-full border border-wine/40 px-5 py-2 text-sm text-wine">
            {copied ? 'Copied' : 'Copy address'}
          </button>
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="rounded-full bg-wine px-5 py-2 text-sm text-paper">
            Open in Maps
          </a>
        </div>
      </div>
    </Section>
  )
}
