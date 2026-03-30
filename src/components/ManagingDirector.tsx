import drShajahan from "@/assets/team/Dr-shajahan-Pa-Managing-director-bds-mds-prosthodontist.jpg";

const credentials = [
  "BDS, MDS — Prosthodontist & Implantologist",
  "Graduate & Post-Graduate: Rajiv Gandhi Institute of Health Sciences",
  "Professor at Royal Dental College, Palakkad",
  "Associate Fellow, World Clinical Laser Institute, Seoul",
  "Pioneer of Laser & Implant Dentistry in the region",
  "Founder of Supreme Dental Clinic (Est. 1998)",
];

const badges = [
  "Laser Cosmetic Dentist",
  "Implantologist",
  "Smile Design Specialist",
  "BDS · MDS",
  "25+ Years",
];

const ManagingDirector = () => {
  return (
    <section id="director" className="py-24 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Image ── */}
          <div className="relative order-2 lg:order-1">
            <div className="glass-strong rounded-3xl p-3">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                <img
                  src={drShajahan}
                  alt="Prof. Dr. Shajahan P. A — Managing Director"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Name badge */}
            <div className="absolute -bottom-5 -left-5 glass-strong rounded-2xl px-5 py-4 shadow-xl">
              <p className="font-serif text-base font-bold text-foreground leading-tight">
                Prof. Dr. Shajahan P. A
              </p>
              <p className="text-xs text-primary font-semibold mt-0.5">
                Managing Director · Founder
              </p>
            </div>
          </div>

          {/* ── Content ── */}
          <div className="order-1 lg:order-2">
            <span className="text-primary font-semibold text-xs uppercase tracking-widest">
              Meet Our Founder
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-3">
              Prof. Dr. Shajahan P. A
            </h2>
            <p className="text-muted-foreground font-medium mb-6">
              Consultant Prosthodontist & Implantologist · Founder, Supreme Dental Centre
            </p>

            {/* Credentials */}
            <ul className="space-y-3 mb-8">
              {credentials.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                  <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            {/* Expertise badges */}
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, i) => (
                <span
                  key={i}
                  className="rounded-full bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 text-xs font-semibold uppercase tracking-wide"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManagingDirector;
