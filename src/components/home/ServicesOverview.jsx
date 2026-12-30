function ServicesOverview() {
  const services = [
    { name: "Office Cleaning", image: "/office-cleaning.webp" },
    { name: "Commercial Cleaning", image: "/commercial-cleaning.webp" },
    { name: "School Cleaning", image: "/school-cleaning.webp" },
    { name: "Healthcare Facility Cleaning", image: "/health-care.webp" },
    { name: "Deep Cleaning", image: "deep-cleaning.webp" },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-[#E8F5EE]">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">
        {/* SECTION HEADING */}
        <div className="max-w-2xl mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            What We Do
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#26352D] mt-3">
            Our Cleaning Services
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Explore our range of professional cleaning services for different
            organisational environments.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.name}
              className="group w-full overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
            >
              {/* SERVICE IMAGE */}
              <div className="w-full h-48 bg-gray-200">
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                )}
              </div>

              {/* SERVICE DETAILS */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#26352D]">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  Professional cleaning solutions for your facility's cleaning
                  requirements.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesOverview;
