import { useEffect, useRef, useState } from "react";
import { ArrowRight, Phone, Clock, MapPin, Shield, Award, Users } from "lucide-react";
import heroImage from "@/assets/hero-dental.jpg";

/* ─────────────────────────────────────────────
   Animated counter hook
───────────────────────────────────────────── */
function useCounter(target: number, duration = 2000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

/* ─────────────────────────────────────────────
   Main Hero
───────────────────────────────────────────── */
const Hero = () => {
  const [visible, setVisible] = useState(false);
  const [countersStarted, setCountersStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => setCountersStarted(true), 800);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const years    = useCounter(25, 1800, countersStarted);
  const patients = useCounter(50, 1800, countersStarted);
  const experts  = useCounter(15, 1500, countersStarted);

  const stats = [
    { icon: Award,  value: `${years}+`,    label: "Years Excellence" },
    { icon: Users,  value: `${patients}k+`, label: "Happy Patients" },
    { icon: Shield, value: `${experts}+`,   label: "Dental Experts" },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Background ── */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern dental clinic interior"
          className="w-full h-full object-cover hero-scale"
        />
        {/* Strong left overlay for text, fades to show image on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(220,35%,6%)]/88 via-[hsl(220,35%,8%)]/55 to-[hsl(220,35%,10%)]/10" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220,35%,6%)]/45 via-transparent to-transparent" />
      </div>

      {/* ── Decorative orbs ── */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-primary/6 blur-3xl pointer-events-none orb-float" />

      {/* ── Content ── */}
      <div className="container mx-auto px-6 relative z-10 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ─── Left column ─── */}
          <div>

            {/* Eyebrow pill */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm mb-8 transition-all ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              style={{ transitionDuration: "700ms" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold tracking-widest uppercase text-primary">
                24/7 Emergency Services Available
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`hero-text-shadow font-serif text-5xl md:text-6xl lg:text-[4.25rem] font-bold text-white leading-[1.1] mb-6 transition-all ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDuration: "800ms", transitionDelay: "100ms" }}
            >
              A Complete{" "}
              <span className="relative inline-block">
                <span className="text-primary italic">Dental</span>
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary/50 rounded-full" />
              </span>
              {" "}Solution
              <br />
              <span className="text-white/90 font-normal text-4xl md:text-5xl lg:text-[3.2rem]">
                for You &amp; Your Family
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className={`hero-subtext-shadow text-base md:text-lg text-white/80 mb-10 max-w-md leading-relaxed transition-all ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDuration: "800ms", transitionDelay: "200ms" }}
            >
              Experience world-class dental care with advanced technology and
              a team of specialized dentists committed to your perfect smile —{" "}
              <span className="text-primary font-semibold">25+ years of trust</span> in Thrissur.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 mb-14 transition-all ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDuration: "800ms", transitionDelay: "300ms" }}
            >
              <a href="#contact">
                <button className="hero-btn-primary group flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-wide">
                  Book Appointment
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </a>
              <a href="#services">
                <button className="hero-btn-outline flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold tracking-wide">
                  Explore Services
                </button>
              </a>
            </div>

            {/* Stats row */}
            <div
              className={`flex items-center gap-8 transition-all ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDuration: "800ms", transitionDelay: "450ms" }}
            >
              {stats.map((s, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary transition-all duration-300 group-hover:bg-primary/25 group-hover:scale-110">
                    <s.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-white leading-none">{s.value}</p>
                    <p className="text-xs text-white/70 mt-0.5 font-medium">{s.label}</p>
                  </div>
                  {i < stats.length - 1 && (
                    <div className="w-px h-8 bg-white/15 ml-4 hidden sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ─── Right column – info cards ─── */}
          <div className="hidden lg:flex flex-col gap-4 items-end">

            {/* Phone card */}
            <div
              className={`w-full max-w-xs hero-card transition-all ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
              style={{ transitionDuration: "900ms", transitionDelay: "350ms" }}
            >
              <div className="rounded-2xl p-6 bg-gradient-to-br from-primary to-amber-500 shadow-2xl shadow-primary/25">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-black/15 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-black/80" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-black/60 mb-1">Emergency Line</p>
                    <p className="text-lg font-bold text-black leading-tight">907 227 7275</p>
                    <p className="text-sm text-black/65 mt-0.5">974 584 3428</p>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-black/15">
                  <a
                    href="tel:9072277275"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-black/80 hover:text-black transition-colors"
                  >
                    Tap to call now
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div
              className={`w-full max-w-xs transition-all ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
              style={{ transitionDuration: "900ms", transitionDelay: "500ms" }}
            >
              <div className="rounded-2xl p-6 bg-white/8 backdrop-blur-xl border border-white/12 shadow-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-white text-sm tracking-wide uppercase">Opening Hours</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/80">Mon – Sat</span>
                    <span className="text-sm font-semibold text-white bg-white/10 px-3 py-1 rounded-full">9:30 AM – 6:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/80">Sunday</span>
                    <span className="text-sm font-semibold text-white bg-white/10 px-3 py-1 rounded-full">9:30 AM – 5:00 PM</span>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-white/65 leading-relaxed">
                    Main: Kaipamangalam, Thrissur, Kerala
                    <br />Sub: Thriprayar 680566 · Kothakulam 680567
                  </p>
                </div>
              </div>
            </div>

            {/* Rating badge */}
            <div
              className={`transition-all ${visible ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-8 scale-95"}`}
              style={{ transitionDuration: "900ms", transitionDelay: "650ms" }}
            >
              <div className="flex items-center gap-4 bg-white/8 backdrop-blur-xl border border-white/12 rounded-2xl px-5 py-4">
                <div className="flex flex-col items-center">
                  <p className="text-2xl font-bold text-white leading-none">4.9</p>
                  <p className="text-xs text-primary font-semibold mt-0.5">/ 5.0</p>
                </div>
                <div className="w-px h-10 bg-white/15" />
                <div>
                  <div className="flex items-center gap-0.5 mb-1">
                    {[0,1,2,3,4].map((i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-primary" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="text-xs text-white/75 font-medium">Trusted by 50,000+ patients</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Bottom fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default Hero;
