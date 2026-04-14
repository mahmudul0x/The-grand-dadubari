import { Link } from "react-router-dom";
import resort01 from "@/assets/resort-01.png";
import resort04 from "@/assets/resort-04.png";
import ScrollReveal from "@/components/ScrollReveal";
import { TreePine, Heart, Award, Shield } from "lucide-react";

const timeline = [
  { year: "2018", title: "Foundation", desc: "The Grand Dadu Bari Park Resort was established with a vision to create a nature-first luxury retreat in Dinajpur." },
  { year: "2019", title: "Grand Opening", desc: "Opened doors to guests with our first cottages and lake facilities, quickly becoming a beloved destination." },
  { year: "2021", title: "Expansion", desc: "Added VIP suites, restaurant, and enhanced garden landscapes to meet growing demand." },
  { year: "2024", title: "Recognition", desc: "Recognized as one of the top eco-resorts in northern Bangladesh, hosting thousands of happy guests." },
];

const values = [
  { icon: TreePine, title: "Nature First", desc: "Every decision preserves and celebrates our natural surroundings." },
  { icon: Heart, title: "Warm Hospitality", desc: "Genuine care and attention to make every guest feel at home." },
  { icon: Award, title: "Excellence", desc: "High standards in cleanliness, service, and guest experience." },
  { icon: Shield, title: "Sustainability", desc: "Committed to eco-friendly practices for a better future." },
];

const AboutPage = () => (
  <main className="pt-20 pb-16 lg:pb-0">
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <img src={resort01} alt="Resort aerial" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-center px-4">
        <p className="label-serif text-sand mb-3">Our Story</p>
        <h1 className="heading-display text-white">About Us</h1>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-resort max-w-3xl text-center">
        <ScrollReveal>
          <h2 className="heading-section text-foreground mb-6">A Haven of Natural Luxury</h2>
          <p className="text-body">
            The Grand Dadu Bari Park Resort is more than a destination — it's an experience.
            Nestled in the heart of Dinajpur, Bangladesh, our resort offers a unique blend of
            natural beauty and thoughtful luxury. Surrounded by ancient trees, tranquil lakes,
            and manicured gardens, we provide a sanctuary where families, couples, and travelers
            can disconnect from the everyday and reconnect with nature.
          </p>
        </ScrollReveal>
      </div>
    </section>

    <section className="bg-primary section-padding">
      <div className="container-resort">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="label-serif mb-3">Journey</p>
            <h2 className="heading-section text-primary-foreground">Our Timeline</h2>
          </div>
        </ScrollReveal>
        <div className="max-w-2xl mx-auto space-y-8">
          {timeline.map((item, i) => (
            <ScrollReveal key={item.year} delay={i * 0.1}>
              <div className="flex gap-6">
                <div className="shrink-0 w-16 text-right">
                  <span className="font-heading text-xl font-bold text-accent">{item.year}</span>
                </div>
                <div className="border-l-2 border-primary-foreground/20 pl-6 pb-2">
                  <h3 className="font-heading text-lg font-semibold text-primary-foreground">{item.title}</h3>
                  <p className="font-body text-sm text-primary-foreground/70 mt-1">{item.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-resort">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="label-serif mb-3">Values</p>
            <h2 className="heading-section text-foreground">Why We're Different</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.1}>
              <div className="text-center p-6">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="font-body text-sm text-muted-foreground mt-2">{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="relative py-24 overflow-hidden">
      <img src={resort04} alt="Lake view" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative z-10 text-center px-4">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
            Come Experience Dadu Bari
          </h2>
          <Link to="/rooms" className="btn-gold">Book Your Stay</Link>
        </ScrollReveal>
      </div>
    </section>
  </main>
);

export default AboutPage;
