import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import authorPortrait from "@/assets/author-portrait.jpg";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Author", path: "/author" },
  { label: "About the Book", path: "/about-book" },
  { label: "Book Platforms", path: "/book-platforms" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b border-gold/30 transition-all duration-500 ${
        scrolled ? "bg-navy-deep/95 backdrop-blur-sm shadow-2xl" : "bg-navy-deep/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src={authorPortrait}
            alt="Marvin F. Moss"
            className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border border-gold/50"
          />
          <div className="border-l border-gold/40 pl-3 hidden sm:block">
            <div className="font-heading text-xs md:text-sm text-gold tracking-[0.08em] font-bold leading-tight">
              MARVIN MOSS
            </div>
            <div className="font-subtitle text-xs text-gold-muted italic leading-tight">
              A Life Well Lived
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          <div className="flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-heading text-xs tracking-[0.1em] uppercase transition-all duration-300 relative group ${
                  location.pathname === link.path ? "text-gold" : "text-stone/70 hover:text-gold"
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? "w-full" : ""}`} />
              </Link>
            ))}
          </div>
          
          <Link 
            to="/book-platforms" 
            className="btn-gold-solid py-2 px-6 text-[10px] tracking-[0.2em] hover:scale-105 transition-transform"
          >
            BUY NOW
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-gold p-2"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden bg-navy-deep border-t border-gold/20 overflow-hidden transition-all duration-500 ease-in-out ${
          mobileOpen ? "max-h-[500px] py-8 shadow-inner" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-center gap-6 px-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-heading text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${
                location.pathname === link.path ? "text-gold" : "text-stone/70 hover:text-gold"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            to="/book-platforms" 
            className="btn-gold-solid w-full text-center py-3 tracking-[0.2em] text-xs mt-2"
          >
            BUY NOW
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
