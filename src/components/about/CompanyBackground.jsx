function CompanyBackground() {
  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT: COMPANY BACKGROUND */}
          <div className="flex flex-col justify-center">

            <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
              Our Background
            </span>

            <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight text-[#26352D]">
              About CLEENPRO
            </h2>

            <p className="mt-5 leading-relaxed text-gray-600">
              CLEENPRO provides professional cleaning solutions for
              organisations seeking clean, healthy and well-maintained
              working environments.
            </p>

            <p className="mt-4 leading-relaxed text-gray-600">
              We aim to support different organisations with cleaning
              services suited to their facilities and specific requirements.
            </p>

          </div>

          {/* RIGHT: COMPANY IMAGE */}
          <div className="w-full h-80 md:min-h-[28rem] bg-[#E8F5EE] rounded-xl overflow-hidden hover:scale-105">
            <img
              src="/about.webp"
              alt="Professional cleaning team at work"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default CompanyBackground;