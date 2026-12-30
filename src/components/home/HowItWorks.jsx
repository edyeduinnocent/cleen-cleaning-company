function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Make an Enquiry",
      description: "Contact our team and tell us about your cleaning requirements.",
    },
    {
      number: "02",
      title: "Discuss Your Needs",
      description: "We learn about your facility and the cleaning services you need.",
    },
    {
      number: "03",
      title: "Receive a Quote",
      description: "Get a quotation based on your cleaning requirements.",
    },
    {
      number: "04",
      title: "Get Started",
      description: "Agree on the arrangements and begin your cleaning service.",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-12 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            Our Process
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#26352D]">
            How It Works
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            Getting started with our professional cleaning services is simple.
          </p>
        </div>

        {/* PROCESS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="min-h-36 border-t-2 border-[#36A875] pt-5"
            >
              <span className="text-sm font-bold text-[#36A875]">
                {step.number}
              </span>

              <h3 className="mt-3 text-lg font-bold text-[#26352D]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;