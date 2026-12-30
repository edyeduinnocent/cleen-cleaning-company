function MissionVision() {
  return (
    <section className="w-full py-16 md:py-24 bg-[#E8F5EE]">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            Our Purpose
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#26352D]">
            Our Mission & Vision
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            The principles that guide our approach to professional cleaning.
          </p>
        </div>

        {/* MISSION AND VISION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* MISSION */}
          <div className="w-full min-h-64 bg-white rounded-xl p-7 md:p-9 shadow-sm">
            <span className="text-sm font-bold uppercase tracking-widest text-[#36A875]">
              Our Mission
            </span>

            <h3 className="mt-4 text-2xl font-bold text-[#26352D]">
              What We Strive to Do
            </h3>

            <p className="mt-4 leading-relaxed text-gray-600">
              To provide reliable professional cleaning solutions that
              support cleaner, healthier and well-maintained environments
              for the organisations we serve.
            </p>
          </div>

          {/* VISION */}
          <div className="w-full min-h-64 bg-[#176B45] rounded-xl p-7 md:p-9 shadow-sm">
            <span className="text-sm font-bold uppercase tracking-widest text-[#B9E8CF]">
              Our Vision
            </span>

            <h3 className="mt-4 text-2xl font-bold text-white">
              What We Aspire to Become
            </h3>

            <p className="mt-4 leading-relaxed text-green-50">
              To be a trusted provider of professional cleaning services,
              recognised for quality, reliability and commitment to
              healthier environments.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default MissionVision;