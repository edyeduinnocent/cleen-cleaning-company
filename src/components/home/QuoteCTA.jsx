import { Link } from "react-router-dom";
function QuoteCTA() {
  return (
    <section className="w-full py-16 md:py-24 bg-[#176B45]">
      <div className="w-full max-w-4xl mx-auto px-5 text-center">
        {/* CTA CONTENT */}
        <span className="text-sm font-semibold uppercase tracking-widest text-[#B9E8CF]">
          Let's Get Started
        </span>

        <h2 className="mt-4 text-3xl md:text-4xl font-bold leading-tight text-white">
          Ready for a Cleaner, Healthier Environment?
        </h2>

        <p className="mt-5 max-w-2xl mx-auto leading-relaxed text-green-50">
          Tell us about your cleaning requirements and request a quotation for
          your organisation.
        </p>

        <Link to ="/request-quote"
          className="inline-block mt-8 rounded-lg bg-white px-7 py-3 font-semibold text-[#176B45] transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-[#E8F5EE] hover:shadow-lg active:translate-y-0 motion-reduce:transition-none"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}

export default QuoteCTA;
