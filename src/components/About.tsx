import { CheckCircle2, Award, Users, Building2, Leaf } from "lucide-react";

const highlights = [
  { icon: Award,      text: "State-of-the-art equipment & advanced technology" },
  { icon: Users,      text: "Team of specialized and highly skilled dentists" },
  { icon: Building2,  text: "Comfortable, patient-friendly 7000+ sq. ft. facility" },
  { icon: Leaf,       text: "IMA-certified Eco-Friendly Dental Clinic" },
  { icon: CheckCircle2, text: "Strict sterilization & international safety protocols" },
];

const stats = [
  { value: "25+",  label: "Years of Excellence" },
  { value: "50k+", label: "Happy Patients" },
  { value: "3",    label: "Branches in Kerala" },
  { value: "15+",  label: "Dental Specialists" },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ─── Left: Visual panel ─── */}
          <div className="relative">

            {/* Main feature card */}
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-[hsl(220,45%,16%)] to-[hsl(220,45%,24%)] p-10 text-white shadow-xl">
              <span className="inline-block text-primary font-bold text-xs uppercase tracking-[0.2em] mb-6">
                Est. 1998 · Thrissur, Kerala
              </span>
              <h3 className="font-serif text-3xl font-bold leading-snug mb-6">
                A Legacy of<br />
                <span className="text-primary italic">Trusted Care</span>
              </h3>
              <p className="text-white/75 leading-relaxed text-sm mb-8">
                Founded by Prof. Dr. Shajahan P. A., Supreme Dental Centre
                has served over 50,000 patients across Kerala since 1998,
                combining cutting-edge technology with a compassionate,
                patient-first philosophy.
              </p>

              {/* Mini stats inside card */}
              <div className="grid grid-cols-2 gap-4">
                {stats.slice(0, 4).map((s, i) => (
                  <div key={i} className="bg-white/8 rounded-2xl px-5 py-4 border border-white/10">
                    <p className="text-2xl font-bold text-primary leading-none">{s.value}</p>
                    <p className="text-xs text-white/65 mt-1 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accent badge floating bottom-right */}
            <div className="absolute -bottom-5 -right-5 bg-white border border-border/60 rounded-2xl shadow-xl px-6 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground leading-none">IMA Certified</p>
                <p className="text-xs text-muted-foreground mt-0.5">Eco-Friendly Clinic</p>
              </div>
            </div>
          </div>

          {/* ─── Right: Text content ─── */}
          <div className="lg:pl-4">
            <span className="inline-block text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4">
              About Us
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2 leading-tight">
              Supreme Dental Centre —
            </h2>
            <p className="font-serif text-2xl text-primary italic mb-6">
              A Gift of God's Own Country
            </p>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Supreme Dental Centre is a super-speciality laser-assisted implant dental clinic
              with its main branch in Kaipamangalam, Thrissur, Kerala, and sub branches at
              Thriprayar and Kothakulam. It is a standalone dental clinic in the region with a
              team of specialised dentists using the most advanced techniques and equipment.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Founded in 1998 by Prof. Dr. Shajahan P. A., the clinic has grown into a
              trusted name across Kerala, built on a foundation of sterilisation, ethics,
              and patient satisfaction.
            </p>

            {/* Highlights */}
            <ul className="space-y-3">
              {highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary/20 transition-colors">
                    <h.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground/80 text-sm leading-relaxed pt-1.5">{h.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
