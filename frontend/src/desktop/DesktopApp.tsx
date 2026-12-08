import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Doctors from '../components/Doctors'
import FirstVisit from '../components/FirstVisit'
import Faq from '../components/Faq'
// import AppointmentForm from '../components/AppointmentForm' // landing — rezerwacja wyłączona
import Contact from '../components/Contact'
import PhoneCta from '../components/PhoneCta'
import PageShimmer from '../components/PageShimmer'
import SiteFooter from '../components/SiteFooter'
import '../App.css'

export default function DesktopApp() {
  return (
    <div className="app">
      <PageShimmer />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Doctors />
        <FirstVisit />
        <Faq />
        {/* <AppointmentForm /> */}
        <Contact />
      </main>
      <SiteFooter />
      <PhoneCta />
    </div>
  )
}
