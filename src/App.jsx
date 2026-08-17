import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import About from './components/About'
import Appointment from './components/Appointment'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <section id="home"><Hero /></section>
      <section id="services"><Services /></section>
      <WhyUs />
      <section id="about"><About /></section>
      <section id="testimonials"><Testimonials /></section>
      <Appointment />
      <Footer />
    </div>
  )
}

export default App
