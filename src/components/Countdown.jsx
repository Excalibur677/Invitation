import Section from './ui/Section'
import useCountdown from '../hooks/useCountdown'
import { invite } from '../data/invite'

export default function Countdown() {
  const t = useCountdown(invite.date)
  const items = [['Days', t.days], ['Hours', t.hours], ['Mins', t.mins], ['Secs', t.secs]]
  return (
    <Section id="countdown" className="bg-paper">
      <p className="text-xs uppercase tracking-[0.4em] text-wine/70">Counting down to forever</p>
      <h2 className="mt-4 font-script text-5xl text-wine sm:text-6xl">Save the date</h2>
      <div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-3">
        {items.map(([label, v]) => (
          <div key={label} className="rounded-xl border border-gold/60 bg-white/40 py-4">
            <div className="text-3xl font-semibold tabular-nums text-wine sm:text-4xl">{String(v).padStart(2, '0')}</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-wine/70">{label}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}

