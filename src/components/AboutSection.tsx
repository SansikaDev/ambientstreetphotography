import { useScrollAnimation } from '../hooks/useScrollAnimation'

const AboutSection = () => {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="about" className="w-full min-h-screen flex items-center justify-center p-4 md:p-8 bg-orange-custom">
      <div ref={ref} className="w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Side - Title and Text */}
          <div className={`space-y-6 md:space-y-8 slide-up-on-scroll ${isVisible ? 'visible' : ''}`}>
            <h2 className="text-7xl md:text-8xl lg:text-9xl font-extrabold text-yellow-500 leading-none">
              about
            </h2>
            
            <p className="text-yellow-500 text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl">
              Welcome to my world of visual storytelling. I am Asel Deesara, a passionate photographer dedicated to freezing moments in time. With a keen eye for detail and a love for authentic emotions.
            </p>
            
            <button className="group flex items-center gap-3 px-6 py-3 rounded-full border-2 border-yellow-500 text-yellow-500 bg-transparent hover:bg-yellow-500 transition-all duration-300">
              <span className="group-hover:text-orange-custom font-medium">Learn More</span>
              <svg className="w-5 h-5 group-hover:text-orange-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          {/* Right Side - Circular Camera with GEAR MY Text */}
          <div className={`relative flex items-center justify-center slide-up-on-scroll ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="relative w-full max-w-lg aspect-square">
              {/* Circular Background */}
              <div className="absolute inset-0 bg-yellow-500 rounded-full flex items-center justify-center overflow-hidden">
                {/* Rotating GEAR MY Text */}
                <div className="absolute inset-0 animate-spin-slow">
                  <svg className="w-full h-full" viewBox="0 0 400 400">
                    <defs>
                      <path id="circle-path" d="M 200, 200 m -150, 0 a 150,150 0 1,1 300,0 a 150,150 0 1,1 -300,0" />
                    </defs>
                    <text fill="#cf7425" fontSize="20" fontFamily="Arial, sans-serif" fontWeight="bold">
                      <textPath href="#circle-path" startOffset="0%">
                        GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • 
                      </textPath>
                    </text>
                    <text fill="#cf7425" fontSize="20" fontFamily="Arial, sans-serif" fontWeight="bold" opacity="0.5">
                      <textPath href="#circle-path" startOffset="10%">
                        GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • GEAR MY • 
                      </textPath>
                    </text>
                  </svg>
                </div>
                
                {/* Camera Image */}
                <div className="relative z-10 w-3/5 h-3/5">
                  <img
                    src="https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600&h=600&fit=crop"
                    alt="Vintage Camera"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
            
            {/* Navigation Arrows */}
            <button className="absolute left-0 md:-left-12 w-12 h-12 rounded-full border-2 border-yellow-500 flex items-center justify-center hover:bg-yellow-500 transition-all duration-300 group z-20">
              <svg className="w-6 h-6 text-yellow-500 group-hover:text-orange-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button className="absolute right-0 md:-right-12 w-12 h-12 rounded-full border-2 border-yellow-500 flex items-center justify-center hover:bg-yellow-500 transition-all duration-300 group z-20">
              <svg className="w-6 h-6 text-yellow-500 group-hover:text-orange-custom" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection

