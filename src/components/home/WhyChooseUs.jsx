function WhyChooseUs() {
  const reasons = [
    {
      title: "Professional Service",
      description: "Reliable cleaning services delivered with professionalism.",
    },
    {
      title: "Quality Standards",
      description: "A consistent approach to maintaining clean environments.",
    },
    {
      title: "Flexible Solutions",
      description: "Cleaning services suited to different organisational needs.",
    },
    {
      title: "Customer Focus",
      description: "Solutions designed around your facility's requirements.",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-[#E8F5EE]">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        {/* SECTION HEADING */}
        <div className="max-w-2xl mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            Why Choose Us
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#26352D]">
            Why Work With Cleenpro?
          </h2>
        </div>

        {/* REASONS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="min-h-40 bg-white rounded-xl p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-[#26352D]">
                {reason.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {reason.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;