import { useState } from "react";
import { ArrowUp, MapPin, Phone, Mail, Instagram, Clock } from "lucide-react";

const locations = [
  {
    label: "Main Branch",
    name: "Kaipamangalam, Thrissur",
    mapSrc:
      "https://maps.google.com/maps?q=Kaipamangalam%2C%20Thrissur%2C%20Kerala&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
  {
    label: "Sub Branch 1",
    name: "Thriprayar 680566",
    mapSrc:
      "https://maps.google.com/maps?q=Thriprayar%20680566&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
  {
    label: "Sub Branch 2",
    name: "Kothakulam 680567",
    mapSrc:
      "https://maps.google.com/maps?q=Kothakulam%20680567&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
];

const Footer = () => {
  const [activeMap, setActiveMap] = useState(0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[hsl(222,47%,8%)] text-slate-300 relative">
      {/* Top accent line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* ── Column 1: Brand & Contact ── */}
          <div>
            <h3 className="text-white font-bold text-lg mb-1 tracking-wide">
              Supreme Dental Centre
            </h3>
            <p className="text-primary text-xs uppercase tracking-widest font-semibold mb-6">
              A Super-Speciality Laser Implant Dental Centre
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-slate-400">
                  <p className="text-slate-200 font-medium">Main Branch</p>
                  <p>Kaipamangalam, Thrissur, Kerala</p>
                  <p className="text-slate-500 text-xs mt-1">Sub Branch: Thriprayar 680566</p>
                  <p className="text-slate-500 text-xs">Sub Branch: Kothakulam 680567</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <Phone className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:9072277275" className="hover:text-primary transition-colors">907 227 7275</a>
                  <span className="text-slate-600 mx-2">·</span>
                  <a href="tel:9745843428" className="hover:text-primary transition-colors">974 584 3428</a>
                </div>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="mailto:drshajahanpa@gmail.com" className="hover:text-primary transition-colors break-all">
                  drshajahanpa@gmail.com
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Instagram className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href="https://instagram.com/supreme.dentalcentre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  @supreme.dentalcentre
                </a>
              </li>
            </ul>
          </div>

          {/* ── Column 2: Opening Hours ── */}
          <div>
            <h3 className="text-white font-bold text-lg mb-1 tracking-wide">Opening Hours</h3>
            <div className="h-0.5 w-10 bg-primary mb-6" />
            <div className="flex items-start gap-3 mb-6">
              <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
              <div className="space-y-3 text-sm w-full">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-slate-400">Monday – Saturday</span>
                  <span className="text-white font-medium bg-white/5 px-3 py-1 rounded-full text-xs">
                    9:30 AM – 6:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Sunday</span>
                  <span className="text-white font-medium bg-white/5 px-3 py-1 rounded-full text-xs">
                    9:30 AM – 5:00 PM
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 rounded-xl bg-primary/10 border border-primary/20">
              <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">
                Emergency Line
              </p>
              <p className="text-white font-bold text-base">907 227 7275</p>
              <p className="text-slate-400 text-xs mt-1">Available 24/7 for emergencies</p>
            </div>
          </div>

          {/* ── Column 3: All 3 Locations (tabbed) ── */}
          <div>
            <h3 className="text-white font-bold text-lg mb-1 tracking-wide">Our Locations</h3>
            <div className="h-0.5 w-10 bg-primary mb-4" />

            {/* Tab buttons */}
            <div className="flex gap-1 mb-4 bg-white/5 rounded-xl p-1">
              {locations.map((loc, i) => (
                <button
                  key={i}
                  onClick={() => setActiveMap(i)}
                  className={`flex-1 text-xs font-semibold py-2 px-2 rounded-lg transition-all duration-200 ${
                    activeMap === i
                      ? "bg-primary text-black shadow"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>

            {/* Active map */}
            <div className="rounded-xl overflow-hidden border border-white/10">
              {locations.map((loc, i) => (
                <div key={i} className={activeMap === i ? "block" : "hidden"}>
                  <iframe
                    title={loc.name}
                    src={loc.mapSrc}
                    className="w-full h-52"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">
              {locations[activeMap].name}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 bg-[hsl(222,47%,6%)]">
        <div className="container mx-auto px-6 py-5 relative flex items-center justify-center">
          <p className="text-xs text-slate-500 text-center">
            © {new Date().getFullYear()} Supreme Dental Centre. All Rights Reserved.
            <span className="mx-2 text-slate-700">·</span>
            Kaipamangalam, Thrissur, Kerala
          </p>
          <button
            onClick={scrollToTop}
            className="absolute right-6 w-10 h-10 rounded-full bg-primary/90 text-black flex items-center justify-center shadow-lg hover:bg-primary transition-colors hover:scale-105 duration-200"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
