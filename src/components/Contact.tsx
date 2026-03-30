import { Phone, MapPin, Clock, Mail, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactItems = [
  {
    icon: Phone,
    title: "Phone",
    content: (
      <div className="space-y-1">
        <a href="tel:9072277275" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
          907 227 7275
        </a>
        <a href="tel:9745843428" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
          974 584 3428
        </a>
        <p className="text-xs text-primary font-medium">Emergency: Available 24/7</p>
      </div>
    ),
  },
  {
    icon: MapPin,
    title: "Location",
    content: (
      <div className="space-y-1 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">Main: Kaipamangalam, Thrissur, Kerala</p>
        <p>Sub Branch: Thriprayar 680566</p>
        <p>Sub Branch: Kothakulam 680567</p>
      </div>
    ),
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: (
      <div className="space-y-1 text-sm text-muted-foreground">
        <p>Mon – Sat: <span className="text-foreground font-medium">9:30 AM – 6:00 PM</span></p>
        <p>Sunday: <span className="text-foreground font-medium">9:30 AM – 5:00 PM</span></p>
        <p className="text-xs text-muted-foreground">(Call to confirm Sunday availability)</p>
      </div>
    ),
  },
  {
    icon: Mail,
    title: "Email",
    content: (
      <a
        href="mailto:drshajahanpa@gmail.com"
        className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
      >
        drshajahanpa@gmail.com
      </a>
    ),
  },
  {
    icon: Instagram,
    title: "Instagram",
    content: (
      <a
        href="https://instagram.com/supreme.dentalcentre"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        @supreme.dentalcentre
      </a>
    ),
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-xs uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Contact Us
          </h2>
          <p className="text-muted-foreground">
            Have questions or want to schedule an appointment? Reach us through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* ── Left: Contact Info ── */}
          <div className="lg:col-span-2 space-y-4">
            {contactItems.map((item, i) => (
              <div
                key={i}
                className="flex gap-4 bg-card border border-border/60 rounded-2xl p-5 hover:border-primary/30 transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          {/* ── Right: Appointment Form ── */}
          <div className="lg:col-span-3 glass-strong rounded-3xl p-8">
            <h3 className="font-bold text-xl text-foreground mb-2">
              Book an Appointment
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Fill in your details and we'll get back to you within 24 hours.
            </p>

            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Your Name" className="bg-background/50" />
                <Input placeholder="Phone Number" type="tel" className="bg-background/50" />
              </div>
              <Input placeholder="Email Address" type="email" className="bg-background/50" />
              <Input placeholder="Preferred Date & Time" className="bg-background/50" />
              <Textarea
                placeholder="Tell us about your dental concerns or any questions you have..."
                className="bg-background/50 min-h-[130px] resize-none"
              />
              <Button className="w-full" size="lg">
                Request Appointment
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                We'll confirm your appointment within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
