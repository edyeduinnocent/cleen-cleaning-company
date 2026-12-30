function TeamSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-[#E8F5EE]">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            Our People
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#26352D]">
            The Team Behind Our Services
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            Our cleaning team plays an important role in delivering
            professional cleaning services to the organisations we serve.
          </p>
        </div>

        {/* TEAM IMAGE */}
        <div className="w-full h-80 md:min-h-[32rem] bg-white rounded-xl overflow-hidden">
          <img
            src="/team.webp"
            alt="CLEENPRO cleaning team"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export default TeamSection;