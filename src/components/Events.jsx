import Section from './ui/Section'
import { invite } from '../data/invite'
import { downloadIcs } from '../utils/calendar'

export default function Events() {
  return (
    <Section id="events" className="bg-wine text-paper">
      <p className="text-xs uppercase tracking-[0.4em] text-gold">Join us for</p>
      <h2 className="mt-4 font-script text-5xl text-gold sm:text-6xl">The celebrations</h2>
      <ol className="mx-auto mt-12 max-w-md border-l border-gold/50 text-left">
        {invite.events.map((e) => (
          <li key={e.name} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-gold" />
            <h3 className="text-2xl font-semibold">{e.name}</h3>
            <p className="mt-1 text-sm uppercase tracking-[0.2em] text-gold">{e.when}</p>
            <p className="mt-2 text-paper/80">{e.note}</p>
            <button onClick={() => downloadIcs(e, invite.venue, `${invite.groom} & ${invite.bride}`)} className="mt-3 rounded-full border border-gold/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-gold">Add to calendar</button>
          </li>
        ))}
      </ol>
    </Section>
  )
}

