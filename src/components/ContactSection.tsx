import { useScrollAnimation } from '../hooks/useScrollAnimation'

const ContactSection = () => {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="contact" className="w-full min-h-screen flex items-center justify-center p-4 md:p-8 bg-orange-custom">
      <div ref={ref} className="w-full max-w-4xl text-center">
        <h2 className={`text-7xl md:text-8xl lg:text-9xl font-extrabold text-yellow-500 leading-none mb-8 md:mb-12 slide-up-on-scroll ${isVisible ? 'visible' : ''}`}>
          CONTACT ME
        </h2>
        
        <div className={`space-y-6 md:space-y-8 slide-up-on-scroll ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <p className="text-yellow-500 text-lg md:text-xl leading-relaxed">
            Let's create something amazing together. Get in touch to discuss your photography needs.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center items-center">
            <a
              href="mailto:contact@snapmaster.com"
              className="px-8 py-4 rounded-full border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-orange-custom transition-all duration-300 font-medium"
            >
              Email Me
            </a>
            
            <a
              href="tel:+1234567890"
              className="px-8 py-4 rounded-full border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-orange-custom transition-all duration-300 font-medium"
            >
              Call Me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection

