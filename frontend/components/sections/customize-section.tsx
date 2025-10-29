"use client"

export default function CustomizeSection() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/assets/12.jpg" 
          alt="Customize jewelry" 
          className="w-full h-full object-cover object-center"
        />
        {/* Dark Overlay */}
        {/* <div className="absolute inset-0 bg-black/30"></div> */}
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 md:px-8 lg:px-12 flex items-center">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-white mb-6 md:mb-8 tracking-[0.15em] leading-tight">
            MAKE YOUR OWN
          </h2>
          
          {/* Description */}
          <p className="text-base md:text-lg lg:text-xl text-white/90 mb-8 md:mb-10 leading-relaxed font-light max-w-lg">
            DESIGN A PIECE THAT'S TRULY YOURS , PERSONALIZED, ENGRAVED, AND CRAFTED TO REFLECT YOUR UNIQUE STYLE.
          </p>
          
          {/* Button */}
          <button className="group relative px-8 md:px-10 py-3 md:py-4 bg-transparent border-2 border-white text-white font-light tracking-[0.2em] text-sm md:text-base overflow-hidden transition-all duration-300 hover:text-black">
            <span className="relative z-10">CUSTOMIZE</span>
            <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  )
}