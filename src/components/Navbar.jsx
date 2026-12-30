import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { IconMenu2, IconX } from "@tabler/icons-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

 const linkStyle = ({ isActive }) =>
  `text-sm font-medium transition-colors duration-300 ${
    isActive
      ? "text-[#36A875]"
      : "text-white hover:text-[#36A875]"
  }`;
  return (
    <nav className="w-full bg-[#176B45] sticky top-0 z-50 shadow-lg">
      <div className="w-full max-w-7xl mx-auto px-5 lg:px-12 flex items-center justify-between h-20">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold tracking-wide text-white">
          CLEEN<span className="text-[#B9E8CF]">PRO</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <Link
          to="/request-quote"
          className="hidden md:inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#176B45] hover:bg-[#E8F5EE] transition-colors"
        >
          Request a Quote
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <IconX size={28} /> : <IconMenu2 size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/15 px-5 py-5">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkStyle}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/request-quote"
              onClick={() => setMenuOpen(false)}
              className="w-full rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-[#176B45]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;