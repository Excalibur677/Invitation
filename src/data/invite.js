// wedding on 7 Feb 2027
const YEAR = 2027
const MONTH = 2
const mon = new Date(YEAR, MONTH - 1).toLocaleString('en-IN', { month: 'short' })

const mm = String(MONTH).padStart(2, '0')

export const invite = {
  groom: 'Sameer',
  bride: 'Ekta',
  initials: 'S & E',
  date: `${YEAR}-${String(MONTH).padStart(2, '0')}-07T17:00:00+05:30`,
  city: 'Patiala, Punjab',
  heroPhoto: '/photos/hero.webp',
  gallery: ['lake-1', 'lake-2', 'rings', 'henna', 'laugh', 'hilltop', 'cafe', 'mirror'],
  families: {
    groom: 'Ajay Jangra & Sulochana Jangra',
    bride: 'Rajender Kumar & Suman Devi',
  },
  events: [
    { name: 'Haldi', start: `${YEAR}-${mm}-06T11:00:00+05:30`, when: `6 ${mon} ${YEAR}, 11:00 AM`, note: 'Turmeric, laughter and blessings' },
    { name: 'Mehendi & Sangeet', start: `${YEAR}-${mm}-06T17:00:00+05:30`, when: `6 ${mon} ${YEAR}, 5:00 PM`, note: 'Henna, music and dance' },
    { name: 'Wedding', start: `${YEAR}-${mm}-07T17:00:00+05:30`, when: `7 ${mon} ${YEAR}, 5:00 PM`, note: 'Pheras and blessings' },
  ],
  venue: {
    name: 'NIS Patiala',
    address: 'Patiala, Punjab',
    mapsUrl: 'https://maps.google.com/?q=NIS+Patiala',
  },
  contacts: [{ name: 'Sameer', phone: '918898578898' }],
}


