import { invite } from '../data/invite'

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-10 text-center text-paper/70">
      <p className="font-script text-4xl text-gold">{invite.initials}</p>
      <p className="mt-3 text-xs uppercase tracking-[0.3em]">With love, from our families</p>
      <p className="mt-6 text-[11px] tracking-widest text-paper/40">Pre-wedding photographs: Aarav Photography</p>
    </footer>
  )
}
