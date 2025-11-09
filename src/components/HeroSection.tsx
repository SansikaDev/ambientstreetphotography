import { useEffect, useState } from 'react'

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center">
      {/* Main Container with Dark Green Border */}
      <div className="w-full bg-orange-custom rounded-[60px] md:rounded-[80px] p-4 md:p-6 lg:p-8 relative overflow-hidden">
        {/* Inner Lime Green Background */}
        <div className="bg-yellow-500 rounded-[50px] md:rounded-[70px] p-6 md:p-8 lg:p-12 relative overflow-hidden min-h-[600px] md:min-h-[700px] lg:min-h-[800px]">
          
          {/* Background Pattern/Glow Effect */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-light rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-light rounded-full blur-3xl"></div>
          </div>

          {/* Main Title - Ambient Street */}
          <div className="relative z-10 mb-8 md:mb-12 overflow-hidden">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <h1 className={`text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-extrabold text-orange-custom leading-none mb-2 md:mb-0 ${isLoaded ? 'slide-in-left' : 'opacity-0'}`}>
                AMBIENT
              </h1>
              <h1 className={`text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-extrabold text-orange-custom leading-none relative ${isLoaded ? 'slide-in-right' : 'opacity-0'}`}>
                STREET
                {/* Reflection/Shadow Effect */}
                <span className="absolute top-full left-0 text-yellow-500 opacity-30 blur-sm transform scale-y-[-1] translate-y-[-10px]">
                  STREET
                </span>
              </h1>
            </div>
          </div>

          {/* Content Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
            
            {/* Left Text Box */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="group bg-orange-custom rounded-3xl p-6 md:p-8 shadow-2xl hover:bg-yellow-500 transition-all duration-300">
                <p className="text-yellow-500 group-hover:text-orange-custom text-sm md:text-base lg:text-lg mb-6 leading-relaxed transition-colors duration-300">
                  What makes my photography unique is the combination of technical expertise and a personal touch
                </p>
                
                {/* Social Icons */}
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-yellow-500 border-2 border-orange-custom flex items-center justify-center hover:bg-orange-custom hover:text-yellow-500 transition-all duration-300 transform hover:scale-110"
                  >
                    <svg className="w-6 h-6 text-orange-custom group-hover:text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-yellow-500 border-2 border-orange-custom flex items-center justify-center hover:bg-orange-custom hover:text-yellow-500 transition-all duration-300 transform hover:scale-110"
                  >
                    <svg className="w-6 h-6 text-orange-custom group-hover:text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                  
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-yellow-500 border-2 border-orange-custom flex items-center justify-center hover:bg-orange-custom hover:text-yellow-500 transition-all duration-300 transform hover:scale-110"
                  >
                    <svg className="w-6 h-6 text-orange-custom group-hover:text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Center - Photographer Image with Ghosting Effect */}
            <div className="lg:col-span-1 order-1 lg:order-2 relative flex items-center justify-center">
              <div className="relative w-full max-w-md md:max-w-lg lg:max-w-xl">
                {/* Ghost Layers */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&crop=face"
                    alt="Photographer ghost 1"
                    className="ghost-layer w-full h-full object-cover rounded-lg"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&crop=face"
                    alt="Photographer ghost 2"
                    className="ghost-layer-2 w-full h-full object-cover rounded-lg"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&crop=face"
                    alt="Photographer ghost 3"
                    className="ghost-layer-3 w-full h-full object-cover rounded-lg"
                  />
                </div>
                
                {/* Main Photographer Image */}
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&crop=face"
                  alt="Photographer"
                  className="relative z-10 w-full h-auto object-cover rounded-lg float-animation shadow-2xl"
                />
              </div>
            </div>

            {/* Right Text Box */}
            <div className="lg:col-span-1 order-3">
              <div className="group bg-orange-custom rounded-3xl p-6 md:p-8 shadow-2xl hover:bg-yellow-500 transition-all duration-300">
                <p className="text-yellow-500 group-hover:text-orange-custom text-sm md:text-base lg:text-lg mb-6 leading-relaxed transition-colors duration-300">
                  Immerse yourself in a world where each frame tells a tale, capturing the beauty of the ordinary and the extraordinary
                </p>
                
                {/* Scroll Down Icon */}
                <button
                  onClick={() => scrollToSection('about')}
                  className="w-12 h-12 rounded-full bg-orange-custom border-2 border-yellow-500 flex items-center justify-center hover:bg-yellow-500 transition-all duration-300 transform hover:scale-110 mx-auto group/button"
                  aria-label="Scroll down"
                >
                  <svg className="w-6 h-6 text-yellow-500 group-hover/button:text-orange-custom transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Navigation Bar */}
          <nav className="relative z-10 mt-8 md:mt-12">
            <div className="group bg-yellow-500 rounded-2xl md:rounded-3xl p-4 md:p-6 hover:bg-orange-custom transition-all duration-300">
              <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8">
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-orange-custom group-hover:text-yellow-500 transition-colors duration-300 text-base md:text-lg font-medium px-4 py-2"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('works')}
                  className="text-orange-custom group-hover:text-yellow-500 transition-colors duration-300 text-base md:text-lg font-medium px-4 py-2"
                >
                  Works
                </button>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-orange-custom group-hover:text-yellow-500 transition-colors duration-300 text-base md:text-lg font-medium px-4 py-2"
                >
                  Gallery
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-orange-custom group-hover:text-yellow-500 transition-colors duration-300 text-base md:text-lg font-medium px-4 py-2"
                >
                  Contact
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

