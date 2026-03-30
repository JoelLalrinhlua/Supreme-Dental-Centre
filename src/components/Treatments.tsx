import { ChevronRight } from "lucide-react";
import service1 from "../assets/service1.jpg";
import service2 from "../assets/service2.jpg";
import service3 from "../assets/service3.jpg";
import service4 from "../assets/service4.jpg";
import service5 from "../assets/service5.jpg";
import service6 from "../assets/service6.jpg";
import service7 from "../assets/service7.jpg";
import service8 from "../assets/service8.jpg";
import service9 from "../assets/service9.jpg";
import service10 from "../assets/service10.jpg";
import service11 from "../assets/service11.jpg";
import service12 from "../assets/service12.jpg";
import service13 from "../assets/service13.jpg";
import service14 from "../assets/service14.jpg";
import service15 from "../assets/service15.jpg";
import service16 from "../assets/service16.jpg";
import service17 from "../assets/service17.jpg";
import service18 from "../assets/service18.jpg";
import service19 from "../assets/service19.jpg";
import service20 from "../assets/service20.jpg";
import service21 from "../assets/service21.jpg";
import consciousImage from "../assets/conscious.jpg";

const serviceImages = [
  service1, service2, service3, service4, service5, service6, service7,
  service8, service9, service10, service11, service12, service13, service14,
  service15, service16, service17, service18, service19, service20, service21,
];

const treatmentCategories = [
  {
    sectionTitle: "Specialized Procedures",
    treatments: [
      {
        title: "Tooth Replacement Options",
        items: [
          "FPD — Zirconia crowns & bridges",
          "RPD — Acrylic & cast partial dentures",
          "Complete dentures, overdentures & flexible dentures",
        ],
      },
      {
        title: "Dental Implants",
        items: [
          "Guided implant surgery",
          "Single implant & implant bridge",
          "Implant-retained dentures",
        ],
      },
      {
        title: "Laser Assisted Implant Surgery",
        items: [
          "All kinds of implant-supported fixed dentures",
          "Full arch implant overdentures",
        ],
      },
    ],
  },
  {
    sectionTitle: "Kids Dentistry, Surgical Treatments & RCT",
    treatments: [
      {
        title: "Kids Dentistry",
        items: [
          "Pulpectomy & tooth-coloured fillings",
          "Orthodontic trainers for malaligned teeth",
          "Space maintainers & myofunctional appliances",
        ],
      },
      {
        title: "Surgical Gum Treatment",
        items: [
          "Flap surgeries & gingivoplasty",
          "Crown lengthening & frenectomy",
          "Tongue-tie release & impacted teeth removal",
          "Guided tissue regeneration",
        ],
      },
      {
        title: "Root Canal Treatment",
        items: [
          "Rotary single-visit RCT",
          "Laser-assisted & conventional RCT",
          "Re-RCTs by specialists",
        ],
      },
    ],
  },
  {
    sectionTitle: "Cosmetic Dentistry",
    treatments: [
      {
        title: "Cosmetic Smile Designing",
        items: [
          "Smile analysis, bonding & diastema closure",
          "Porcelain veneers & enamel shaping",
          "Cosmetic crowns & dental jewellery",
        ],
      },
      {
        title: "Teeth Whitening",
        items: [
          "Laser & LED-assisted whitening",
          "Chairside whitening system",
          "Take-home bleaching kits",
        ],
      },
      {
        title: "Braces & Clear Aligners",
        items: [
          "Metal braces & clear aligners",
          "Intra-oral scanner treatment planning",
          "Regular monitoring for optimal results",
        ],
      },
    ],
  },
  {
    sectionTitle: "Premium Care & Amenities",
    treatments: [
      {
        title: "Clinic Comforts",
        items: [
          "Fully air-conditioned dental clinic",
          "IMA-certified eco-friendly facility",
          "Wi-Fi & children's play area",
        ],
      },
      {
        title: "Transportation & Parking",
        items: [
          "Transportation facility on demand",
          "Ample parking space available",
        ],
      },
      {
        title: "Dental Tourism & Home Stay",
        items: [
          "Beach & backwater tourism for clients",
          "Home stay for dental tourists & NRIs",
          "EV charging station on site",
        ],
      },
    ],
  },
  {
    sectionTitle: "High-Class Facilities",
    treatments: [
      {
        title: "Attached Multi-Speciality Hospital",
        items: [
          "Associated medical centre for medically compromised patients",
          "Support for diabetic, cardiac & hypertensive patients",
        ],
      },
      {
        title: "Conscious Sedation",
        items: [
          "Safe, awake sedation for anxious patients",
          "Ideal for longer or complex procedures",
        ],
        image: consciousImage,
      },
      {
        title: "Sterilization & Safety",
        items: [
          "Fully sterilized instruments",
          "International hygiene protocols",
          "Disposable & single-use tools",
        ],
      },
    ],
  },
  {
    sectionTitle: "X-ray & Diagnostic Facilities",
    treatments: [
      {
        title: "Orthopantomograph (OPG)",
        items: [
          "OPG with semi-tomography facility",
          "Intra-oral periapical radiographs",
        ],
      },
      {
        title: "Fully Digitalised Clinic",
        items: [
          "Complete digital clinical workflow",
        ],
      },
      {
        title: "Intra-Oral Camera",
        items: [
          "Real-time visualisation of oral health",
          "Early detection of caries, cracks & gum issues",
          "Quick, comfortable, non-invasive examination",
        ],
      },
    ],
  },
];

const Treatments = () => {
  let imageIndex = 0;

  return (
    <section id="treatments" className="py-24 bg-background">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-xs uppercase tracking-widest">
            Our Treatments & Facilities
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Full Spectrum of Dental Care
          </h2>
          <p className="text-muted-foreground">
            Explore our complete range of treatments — from routine dental procedures
            to advanced laser implantology and cosmetic smile design.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-16">
          {treatmentCategories.map((category, categoryIndex) => {
            return (
              <div key={categoryIndex}>
                {/* Category divider */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-border" />
                  <h3 className="text-base md:text-lg font-bold text-primary px-4 py-2 rounded-full bg-primary/8 border border-primary/20 whitespace-nowrap">
                    {category.sectionTitle}
                  </h3>
                  <div className="h-px flex-1 bg-border" />
                </div>

                {/* Treatment Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.treatments.map((treatment, index) => {
                    const currentImage = treatment.image
                      ? treatment.image
                      : serviceImages[imageIndex] ?? null;
                    if (!treatment.image) imageIndex++;

                    return (
                      <div
                        key={index}
                        className="bg-card rounded-2xl border border-border/60 overflow-hidden hover:border-primary/30 hover:shadow-md transition-all duration-300 group"
                      >
                        {/* Image */}
                        <div className="h-44 overflow-hidden bg-muted/30">
                          {currentImage ? (
                            <img
                              src={currentImage}
                              alt={treatment.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="text-3xl font-bold text-primary/20">
                                {categoryIndex * 3 + index + 1}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-5">
                          <h4 className="font-bold text-foreground text-base mb-3 group-hover:text-primary transition-colors duration-300">
                            {treatment.title}
                          </h4>
                          <ul className="space-y-1.5">
                            {treatment.items.map((item, itemIndex) => (
                              <li
                                key={itemIndex}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                              >
                                <ChevronRight className="w-3.5 h-3.5 text-primary/70 flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Treatments;
