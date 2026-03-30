import {
  Microscope,
  Smile,
  Baby,
  Stethoscope,
  Zap,
  ScanLine,
  Shield,
  Star,
} from "lucide-react";

const specialties = [
  {
    icon: Star,
    title: "Prosthodontics & Implantology",
    description:
      "Expert dental implants, guided implant surgery, crowns, bridges, and full-mouth prosthetic solutions.",
    color: "from-amber-500/20 to-orange-500/10",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-600",
  },
  {
    icon: Zap,
    title: "Laser Dentistry",
    description:
      "Laser-assisted implant surgery, root canal treatment, gum therapy, and teeth whitening for minimal discomfort.",
    color: "from-yellow-500/15 to-amber-400/10",
    iconBg: "bg-yellow-500/15",
    iconColor: "text-yellow-600",
  },
  {
    icon: Smile,
    title: "Cosmetic Smile Designing",
    description:
      "Smile analysis, veneers, diastema closure, enamel shaping, and full cosmetic repositioning.",
    color: "from-rose-500/15 to-pink-400/10",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-600",
  },
  {
    icon: Microscope,
    title: "Endodontics (RCT)",
    description:
      "Rotary single-visit and laser-assisted root canal treatments, and re-RCTs by specialists.",
    color: "from-blue-500/15 to-indigo-400/10",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-600",
  },
  {
    icon: Shield,
    title: "Orthodontics",
    description:
      "Metal braces, clear aligners, and intra-oral scanner-based personalised treatment planning.",
    color: "from-emerald-500/15 to-teal-400/10",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-600",
  },
  {
    icon: Baby,
    title: "Paediatric Dentistry",
    description:
      "Child-friendly pulpectomy, space maintainers, orthodontic trainers, and myofunctional appliances.",
    color: "from-purple-500/15 to-violet-400/10",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-600",
  },
  {
    icon: Stethoscope,
    title: "Periodontics & Oral Surgery",
    description:
      "Flap surgeries, frenectomy, tongue-tie release, impacted teeth removal, and guided tissue regeneration.",
    color: "from-cyan-500/15 to-sky-400/10",
    iconBg: "bg-cyan-500/15",
    iconColor: "text-cyan-600",
  },
  {
    icon: ScanLine,
    title: "Digital Diagnostics",
    description:
      "OPG with semi-tomography, intra-oral camera, and a fully digitalised clinical workflow.",
    color: "from-slate-500/15 to-gray-400/10",
    iconBg: "bg-slate-500/15",
    iconColor: "text-slate-600",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-[hsl(220,14%,97%)]">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-bold text-xs uppercase tracking-[0.2em] mb-3">
            What We Offer
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Dental Care
          </h2>
          <div className="w-14 h-0.5 bg-primary mx-auto mb-5 rounded-full" />
          <p className="text-muted-foreground leading-relaxed">
            From routine check-ups to advanced laser implantology, our super-speciality
            centre delivers world-class dentistry under one roof.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {specialties.map((s, i) => (
            <div
              key={i}
              className={`group relative bg-white rounded-2xl p-6 border border-border/60 hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden cursor-default`}
            >
              {/* Subtle gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-13 h-13 w-12 h-12 rounded-xl ${s.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className={`w-5 h-5 ${s.iconColor}`} />
                </div>

                {/* Number */}
                <span className="text-xs font-bold text-foreground/20 absolute top-5 right-5 font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="font-bold text-foreground text-[15px] mb-2.5 leading-snug group-hover:text-foreground transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.description}
                </p>
              </div>

              {/* Bottom accent bar */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
