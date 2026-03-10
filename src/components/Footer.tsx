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
                MARVIN MOSS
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
          <div className="label-gold mb-4 text-xs">Quick Links</div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "About", path: "/about" },
              { label: "West Point", path: "/west-point" },
              { label: "Vietnam", path: "/vietnam" },
              { label: "America", path: "/america" },
              { label: "Public Service", path: "/public-service" },
              { label: "Family", path: "/family" },
              { label: "FAQ", path: "/faq" },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-body text-sm text-stone/60 hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Col 3 - Contact */}
        <div className="text-center md:text-left">
          <div className="label-gold mb-4 text-xs">Contact</div>
          <div className="font-body text-sm text-stone/60 space-y-1">
            <p>
              Email:{" "}
              <a href="mailto:mmoss8@centurylink.net" className="hover:text-gold transition-colors">
                mmoss8@centurylink.net
              </a>
            </p>
            <p>Phone: 434-906-6168</p>
            <p className="mt-3 italic text-stone/40">Publisher information forthcoming.</p>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-gold/20 py-4 text-center">
      <p className="font-body text-xs text-stone/40">
        © 2025 Marvin F. Moss. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
