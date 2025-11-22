import { useState } from 'react'

import './App.css'
import Navbar from './components/navbar'
import Home from './components/home'
import Footer from './components/footer'  
import Mains from './components/mains'
import About from './components/about'

function App() {

  return (
    <>
      <Navbar />

      {/* Home Section */}
      <section id="home">
        <Home />
      </section>

      {/* Destinations / Mains Section */}
      <section id="destinations">
        <Mains />
      </section>
<section id="about">
  <About />
</section>
      {/* Contact / Footer Section */}
      <section id="contact">
        <Footer />
      </section>
    </>
  )
}

export default App
