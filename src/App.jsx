import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PopularDishes from './components/PopularDishes'
import AboutSection from './components/AboutSection'
import FacilitiesSection from './components/FacilitiesSection'
import BlogSection from './components/BlogSection'
import OffersSection from './components/OffersSection'
import ReviewsSection from './components/ReviewsSection'
import ChefSection from './components/ChefSection'
import ReservationSection from './components/ReservationSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#f6f4eb] text-[#3b281f] font-sans selection:bg-[#3b281f] selection:text-[#f6f4eb] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <PopularDishes />
        <FacilitiesSection />
        <BlogSection />
        <OffersSection />
        <ReviewsSection />
        <ChefSection />
        <ReservationSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
