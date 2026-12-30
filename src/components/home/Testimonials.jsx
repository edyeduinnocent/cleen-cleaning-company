function Testimonials() {
 const testimonials = [
  {
    quote: "The cleaning team has made a noticeable difference in the cleanliness and overall appearance of our workspace. Their attention to detail is impressive.",
    name: "Mr.Kisaalita Wareed",
    role: "Office Manager",
  },
  {
    quote: "We appreciate the professionalism and dedication shown throughout the cleaning process. The service has helped us maintain a clean and welcoming environment.",
    name: "Mr.Kasima Isaac",
    role: "Facility Manager",
  },
  {
    quote: "The team understands the importance of maintaining a clean environment. Their commitment to quality and consistency is something we value.",
    name: "Mr.Muwonge Isaac",
    role: "Organisation Representative",
  },
];

  return (
    <section className="w-full py-16 md:py-24 bg-[#E8F5EE]">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-12 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#176B45]">
            Testimonials
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#26352D]">
            What Our Clients Say
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            Hear from organisations that have experienced our cleaning services.
          </p>
        </div>

        {/* TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="min-h-48 bg-white rounded-xl p-6 shadow-sm flex flex-col justify-between"
            >
              <p className="text-gray-600 leading-relaxed">
                "{testimonial.quote}""
              </p>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <h3 className="font-bold text-[#26352D]">
                  {testimonial.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;