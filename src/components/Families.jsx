import Section from './ui/Section'
import { invite } from '../data/invite'

const Side = ({ label, name, parents, rel }) => (
  <div>
    <p className="text-[10px] uppercase tracking-[0.3em] text-wine/60">{label}</p>
    <h3 className="mt-2 font-script text-5xl text-wine">{name}</h3>
    <p className="mt-3 text-sm uppercase tracking-[0.15em] text-wine/60">{rel}</p>
    <p className="mt-1 text-lg text-wine">{parents}</p>
  </div>
)

export default function Families() {
  const f = invite.families
  return (
    <Section id="story" className="bg-paper pb-4">
      <p className="text-xs uppercase tracking-[0.4em] text-wine/70">A new chapter begins</p>
      <h2 className="mt-4 text-3xl text-wine sm:text-4xl">
        Two families, <span className="text-gold">one celebration</span>
      </h2>
      <p className="mx-auto mt-4 max-w-sm text-wine/80">
        With the blessings of our elders and the love of our families, we invite you to be part of our beginning.
      </p>
      <div className="mx-auto mt-10 grid max-w-2xl gap-10 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <Side rel="Son of" label="The groom" name={invite.groom} parents={f.groom} />
        <span className="font-serif text-4xl italic text-gold">&amp;</span>
        <Side rel="Daughter of" label="The bride" name={invite.bride} parents={f.bride} />
      </div>
    </Section>
  )
}


