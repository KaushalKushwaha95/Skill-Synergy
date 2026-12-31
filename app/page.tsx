import React from 'react'
import Hero from './components/Hero'
import TrainingPrograms from './components/TrainingPrograms'
import Courses from './components/Courses'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

const page = () => {
  return (
    <div>
    <Hero/>
    <Courses/>
    <TrainingPrograms/>
    <CTASection/>
    <Footer/>
    </div>
  )
}

export default page
