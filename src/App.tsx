import { useEffect, useState } from 'react'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import WorksSection from './components/WorksSection'
import GallerySection from './components/GallerySection'
import ContactSection from './components/ContactSection'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Trigger animation on mount/reload
    setIsLoaded(true)
  }, [])

  return (
    <div className={`min-h-screen ${isLoaded ? 'fade-in-blur' : 'opacity-0 blur-[20px]'}`}>
      <HeroSection />
      <AboutSection />
      <WorksSection />
      <GallerySection />
      <ContactSection />
      <ScrollToTop />
    </div>
  )
}

export default App

