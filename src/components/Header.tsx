import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/supreme-dental-logo.jpg";

const navLinks = [
  { href: "#home",       label: "Home" },
  { href: "#about",      label: "About" },
  { href: "#services",   label: "Services" },
  { href: "#treatments", label: "Treatments" },
  { href: "#team",       label: "Our Team" },
  { href: "#contact",    label: "Contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl shadow-sm border-b border-border/40"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center flex-shrink-0">
            <img src={logo} alt="Supreme Dental Centre" className="h-12 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/75 hover:text-primary transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:9072277275"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              <span>907 227 7275</span>
            </a>
            <a
              href="#contact"
              className="hero-btn-primary flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-primary/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-5 border-t border-border/40 bg-background/98 backdrop-blur-xl">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block px-3 py-3 rounded-lg text-foreground/80 hover:text-primary hover:bg-primary/5 transition-all duration-200 text-sm font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-border/40 flex flex-col gap-3">
              <a
                href="tel:9072277275"
                className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground"
              >
                <Phone className="w-4 h-4 text-primary" />
                907 227 7275  ·  974 584 3428
              </a>
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="hero-btn-primary text-center px-5 py-3 rounded-full text-sm font-semibold"
              >
                Book Appointment
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
