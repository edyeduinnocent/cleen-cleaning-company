function OurValues() {
  const values = [
    {
      number: "01",
      title: "Integrity",
      description:
        "Acting honestly and responsibly in our work and relationships.",
    },
    {
      number: "02",
      title: "Excellence",
      description:
        "Striving to deliver quality cleaning services in every assignment.",
    },
    {
      number: "03",
      title: "Accountability",
      description:
        "Taking responsibility for our work and service commitments.",
    },
    {
      number: "04",
      title: "Customer Focus",
      description:
        "Understanding and responding to the cleaning needs of our clients.",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            What Guides Us
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#26352D]">
            Our Core Values
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            The values that guide our decisions, conduct and approach to
            serving our clients.
          </p>
        </div>

        {/* VALUES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <div
              key={value.number}
              className="w-full min-h-40 bg-[#E8F5EE] rounded-xl p-6 md:p-7 transition-transform duration-300 ease-out hover:translate-x-2"
            >
              <span className="text-sm font-bold text-[#36A875]">
                {value.number}
              </span>

              <h3 className="mt-4 text-xl font-bold text-[#26352D]">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default OurValues;