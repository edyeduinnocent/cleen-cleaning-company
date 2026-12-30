function Hero() {
  return (
    <section className="w-full">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center bg-[#E8F5EE] mt-8 gap-6 p-6 py-16 md:p-10 lg:p-16">

          <span className="text-sm font-semibold tracking-widest text-[#176B45]">
            PROFESSIONAL CLEANING SOLUTIONS
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#26352D]">
            A Cleaner Workspace. A Healthier Environment.
          </h1>

          <p className="text-base leading-relaxed text-gray-600 max-w-lg">
            We provide reliable professional cleaning solutions
            for organisations, creating cleaner and healthier
            environments.
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full min-h-80 mt-8 md:min-h-[70vh]">
        <img className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105" src="./hero.webp" alt="Professional cleaning service" />
        </div>

      </div>
    </section>
  );
}

export default Hero;