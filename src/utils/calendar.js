const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const esc = (s) => s.replace(/,/g, '\\,')

export function downloadIcs(event, venue, title) {
  const start = new Date(event.start)
  const end = new Date(start.getTime() + 3 * 3600000)
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invite//EN', 'BEGIN:VEVENT',
    `UID:${event.start}-${event.name}@invite`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(`${event.name} - ${title}`)}`,
    `LOCATION:${esc(`${venue.name}, ${venue.address}`)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  a.download = `${event.name.replace(/\W+/g, '-')}.ics`
  a.click()
  URL.revokeObjectURL(a.href)
}
