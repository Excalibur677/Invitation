import Section from './ui/Section'
import useGuestName from '../hooks/useGuestName'
import { invite } from '../data/invite'

export default function Rsvp() {
  const guest = useGuestName()
  const msg = `${guest ? guest + ' here. ' : ''}We will be joining the celebrations of ${invite.groom} & ${invite.bride}.`
  return (
    <Section id="rsvp" className="bg-wine text-paper">
      <p className="text-xs uppercase tracking-[0.4em] text-gold">{guest ? `Dear ${guest}` : 'Kindly respond'}</p>
      <h2 className="mt-4 font-script text-5xl text-gold sm:text-6xl">RSVP</h2>
      <p className="mx-auto mt-4 max-w-sm text-paper/80">Your presence will make our celebration complete. Let us know on WhatsApp.</p>
      <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3">
        {invite.contacts.map((c) => (
          <a
            key={c.phone}
            href={`https://wa.me/${c.phone}?text=${encodeURIComponent(msg)}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gold px-6 py-3 text-gold transition hover:bg-gold hover:text-wine"
          >
            Message {c.name}
          </a>
        ))}
      </div>
    </Section>
  )
}
