function CompanyIntroduction() {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center gap-5">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
              About Cleenpro
            </span>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#26352D]">
              Your Partner in Professional Cleaning Solutions
            </h2>

            <p className="text-base leading-relaxed text-gray-600">
              We provide professional cleaning solutions designed to help
              organisations maintain clean, healthy and welcoming environments.
            </p>

            <p className="text-base leading-relaxed text-gray-600">
              From offices to commercial facilities, our services are tailored
              to meet different cleaning needs.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          {/* RIGHT IMAGE */}
          <div className="w-full h-80 md:h-[28rem] bg-[#E8F5EE] rounded-xl overflow-hidden">
            <img
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              src="/Us.webp"
              alt="CLEENPRO cleaning services"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompanyIntroduction;
