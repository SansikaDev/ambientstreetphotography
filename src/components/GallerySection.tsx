import { useScrollAnimation } from '../hooks/useScrollAnimation'

const GallerySection = () => {
  const [ref, isVisible] = useScrollAnimation()
  const thumbnails = [
    {
      src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=600&fit=crop",
      alt: "Modern Architecture"
    },
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
      alt: "Mountain Landscape"
    },
    {
      src: "https://images.unsplash.com/photo-1622279457484736-62ae5c6f5900?w=600&h=600&fit=crop",
      alt: "Tennis Ball"
    }
  ]

  return (
    <section id="gallery" className="w-full min-h-screen flex items-center justify-center p-4 md:p-8 bg-orange-custom">
      <div ref={ref} className="w-full max-w-7xl">
        {/* Header Section */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16 slide-up-on-scroll ${isVisible ? 'visible' : ''}`}>
          <div className="space-y-6">
            <p className="text-yellow-500 text-base md:text-lg leading-relaxed max-w-2xl">
              Explore a curated collection of images that traverse landscapes, emotions, and narratives. From the intimate to the grandiose, witness the power of photography to evoke emotions
            </p>
            
            <button className="group flex items-center gap-3 px-6 py-3 rounded-full border-2 border-yellow-500 bg-orange-custom text-yellow-500 hover:bg-yellow-500 hover:text-orange-custom transition-all duration-300">
              <span className="font-medium">View All</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
          
          <div className="flex justify-start lg:justify-end">
            <h2 className="text-7xl md:text-8xl lg:text-9xl font-extrabold text-yellow-500 leading-none">
              gallery
            </h2>
          </div>
        </div>

        {/* Main Image */}
        <div className={`mb-12 md:mb-16 slide-up-on-scroll ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <div className="bg-yellow-500 rounded-3xl md:rounded-[40px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&h=800&fit=crop"
              alt="Person in water"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Thumbnail Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {thumbnails.map((thumbnail, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300 slide-up-on-scroll ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.3 + 0.1 * index}s` }}
            >
              <img
                src={thumbnail.src}
                alt={thumbnail.alt}
                className="w-full h-full object-cover aspect-square"
              />
              <div className="absolute inset-0 bg-orange-custom opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GallerySection

