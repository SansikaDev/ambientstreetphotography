import { useScrollAnimation } from '../hooks/useScrollAnimation'

const WorksSection = () => {
  const [ref, isVisible] = useScrollAnimation()
  const projects = [
    {
      year: "2024",
      title: "Unveiling Perspectives",
      description: "Experience the magic of the exhibition firsthand, mingle with fellow art enthusiasts, and engage in conversations with the artist"
    },
    {
      year: "2023",
      title: "Real Me",
      description: "Gain a deeper understanding of the stories behind the images and the artistic choices that bring them to life"
    },
    {
      year: "2023",
      title: "Emotion Power",
      description: "Witness the power of photography to evoke emotions and stir the soul. Each photograph is a visual poem"
    }
  ]

  return (
    <section id="works" className="w-full min-h-screen flex items-center justify-center p-4 md:p-8 bg-orange-custom">
      <div ref={ref} className="w-full max-w-7xl">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:justify-between md:items-start gap-6 md:gap-8 mb-12 md:mb-16 slide-up-on-scroll ${isVisible ? 'visible' : ''}`}>
          <div className="flex-1">
            <button className="group flex items-center gap-3 px-6 py-3 rounded-full border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-orange-custom transition-all duration-300 mb-6">
              <span className="font-medium">View All</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            
            <p className="text-yellow-500 text-base md:text-lg leading-relaxed max-w-2xl">
              Browse through a diverse works showcasing a blend of candid moments, stunning landscapes, and captivating portraits. The world through the eyes of a dedicated visual storyteller
            </p>
          </div>
          
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-extrabold text-yellow-500 leading-none">
            works
          </h2>
        </div>

        {/* Projects List */}
        <div className="space-y-6 md:space-y-8">
          {projects.map((project, index) => (
            <div key={index} className={`border-t-2 border-yellow-500 pt-6 md:pt-8 slide-up-on-scroll ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: `${0.1 * (index + 1)}s` }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                {/* Year */}
                <div className="md:col-span-2">
                  <span className="text-yellow-500 text-lg md:text-xl font-medium">{project.year}</span>
                </div>
                
                {/* Title and Description */}
                <div className="md:col-span-8 space-y-3">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-500 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-yellow-500 text-base md:text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                {/* Discover Button */}
                <div className="md:col-span-2 flex justify-start md:justify-end">
                  <button className="group px-6 py-3 rounded-full border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-orange-custom transition-all duration-300">
                    <span className="font-medium">Discover</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorksSection

