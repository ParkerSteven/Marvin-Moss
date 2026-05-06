import { Link } from "react-router-dom";
import authorPortrait from "@/assets/author-portrait.jpg";

const Footer = () => (
  <footer className="bg-navy-deep">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Col 1 - Logo */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-3">
            <img
              src={authorPortrait}
              alt="Marvin F. Moss"
              className="w-12 h-12 rounded-full object-cover border border-gold/50"
            />
            <div>
              <div className="font-heading text-sm text-gold tracking-[0.08em] font-bold">
                MARVIN F. MOSS
              </div>
              <div className="font-subtitle text-xs text-gold-muted italic">
                A Life Well Lived
              </div>
            </div>
          </div>
          <p className="font-heading text-sm text-stone/60 tracking-[0.08em]">
            Witness to the American Century
          </p>
        </div>

        {/* Col 2 - Quick Links */}
        <div className="text-center md:text-left">
          <div className="label-gold mb-4 text-xs tracking-[0.2em] uppercase">Quick Links</div>
          <div className="grid grid-cols-1 gap-2">
            {[
              { label: "Author", path: "/author" },
              { label: "About the Book", path: "/about-book" },
              { label: "Book Overview", path: "/book-platforms" },
              { label: "Contact", path: "/contact" },
              { label: "BUY NOW", path: "/book-platforms", highlight: true },
            ].map((link, idx) => (
              <Link
                key={idx}
                to={link.path}
                className={`font-body text-sm transition-colors duration-300 flex items-center justify-center md:justify-start gap-2 ${
                  link.highlight ? "text-gold font-bold tracking-widest mt-2" : "text-stone/60 hover:text-gold"
                }`}
              >
                <span className="text-[10px] text-gold/40">•</span> {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3 - Contact */}
        <div className="text-center md:text-left">
          <div className="label-gold mb-4 text-xs tracking-[0.2em] uppercase">Contact</div>
          <div className="font-body text-sm text-stone/60 space-y-4">
            <p className="leading-relaxed">
              For inquiries regarding the book, author details, or availability, please refer to official publishing platforms.
            </p>
            <p className="italic text-gold/50 text-xs tracking-wider">
              Publisher information forthcoming.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-gold/20 py-6 text-center">
      <p className="font-body text-xs text-stone/40 tracking-widest uppercase">
        © 2025 Marvin F. Moss. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
