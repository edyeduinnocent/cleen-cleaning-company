import { Link } from "react-router-dom";
import {
  IconMapPin,
  IconPhone,
  IconMail,
} from "@tabler/icons-react";

function Footer() {
  return (
    <footer className="w-full bg-[#26352D] text-white shadow-lg">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12 py-14 md:py-16">

        {/* FOOTER GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold tracking-wide">
              CLEEN<span className="text-[#36A875]">PRO</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-gray-300 max-w-xs">
              Professional cleaning solutions for organisations,
              creating cleaner and healthier environments.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/" className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1 inline-block">Home</Link></li>
              <li><Link to="/about" className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1 inline-block">About Us</Link></li>
              <li><Link to="/services" className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1 inline-block">Services</Link></li>
              <li><Link to="/contact" className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1 inline-block">Contact</Link></li>
              <li><Link to="/request-quote" className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1 inline-block">Request a Quote</Link></li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Our Services</h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1 ">Office Cleaning</li>
              <li className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1">Commercial Cleaning</li>
               <li className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1">Healthcare Facility Cleaning</li>
              <li className="transition-colors duration-300 hover:text-[#36A875] hover:translate-x-1">Deep Cleaning</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Contact Us</h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <IconPhone size={19} className="text-[#36A875] shrink-0" />
                <a href="tel:+256700000000" className="hover:text-[#36A875]">
                  +256 700 000 000
                </a>
              </li>

              <li className="flex items-start gap-3">
                <IconMail size={19} className="text-[#36A875] shrink-0" />
                <a href="mailto:info@cleenpro.com" className="hover:text-[#36A875]">
                  info@cleenpro.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <IconMapPin size={19} className="text-[#36A875] shrink-0" />
                <span>Kampala, Uganda</span>
              </li>
            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 border-t border-white/15 pt-6 text-center">
          <p className="text-sm text-gray-400 font-bold">
            © 2026 CLEENPRO. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;