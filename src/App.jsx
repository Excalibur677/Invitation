import { useState } from 'react'
import CurtainIntro from './components/CurtainIntro'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Families from './components/Families'
import Events from './components/Events'
import Venue from './components/Venue'
import Gallery from './components/Gallery'
import Rsvp from './components/Rsvp'
import Footer from './components/Footer'
import MusicToggle from './components/MusicToggle'

export default function App() {
  const [opened, setOpened] = useState(false)

  return (
    <>
      <Hero play={opened} />
      <Families />
      <Countdown />
      <Events />
      <Venue />
      <Gallery />
      <Rsvp />
      <Footer />
      {opened && <MusicToggle />}
      {!opened && <CurtainIntro onOpened={() => setOpened(true)} />}
    </>
  )
}






