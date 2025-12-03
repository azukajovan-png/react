import { useState } from 'react' 
// import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import CallToAction from './components/CallToAction'
import Services from './components/Services'

function App() { 

  return (
    <>
    {/* Hero Section */}
    <Hero />
   
    {/* About */}
    <About />

    {/* CTA */} 
   <CallToAction />

    {/* Services */} 
    <Services />

    </>
  )
}

export default App
