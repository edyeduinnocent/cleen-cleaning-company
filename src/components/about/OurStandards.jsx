function OurStandards() {
  const standards = [
    {
      number: "01",
      title: "Quality Service",
      description:
        "A consistent approach to delivering professional cleaning services.",
    },
    {
      number: "02",
      title: "Reliability",
      description:
        "A commitment to dependable service and meeting agreed requirements.",
    },
    {
      number: "03",
      title: "Professionalism",
      description:
        "Respectful and responsible service when working in client facilities.",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-gray-50">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            Our Commitment
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#26352D]">
            The Standards We Uphold
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            The principles that shape how we approach our cleaning services.
          </p>
        </div>

        {/* STANDARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((standard) => (
            <div
              key={standard.number}
              className="w-full min-h-40 bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100 transition-transform duration-300 hover:-translate-y-2"
            >
              <span className="text-sm font-bold text-[#36A875]">
                {standard.number}
              </span>

              <h3 className="mt-4 text-xl font-bold text-[#26352D]">
                {standard.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {standard.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default OurStandards;