import { Link } from "react-router-dom";
import resort07 from "@/assets/resort-07.png";
import resort06 from "@/assets/resort-06.png";
import resort03 from "@/assets/resort-03.png";
import resort01 from "@/assets/resort-01.png";
import resort02 from "@/assets/resort-02.png";
import resort04 from "@/assets/resort-04.png";
import ScrollReveal from "@/components/ScrollReveal";

const experiences = [
  { title: "Pool & Water Activities", desc: "Swim in our crystal-clear pools or relax by the water surrounded by lush tropical gardens.", img: resort07 },
  { title: "Nature Walking", desc: "Explore well-maintained trails through dense tropical gardens. Discover rare plants, butterflies, and breathtaking viewpoints.", img: resort06 },
  { title: "Outdoor Dining", desc: "Enjoy a family-friendly outdoor dining experience under the open sky with curated catering setups.", img: resort03 },
  { title: "Aerial Resort Views", desc: "Capture stunning moments from above — the winding pools, manicured lawns, and vibrant gardens create unforgettable vistas.", img: resort01 },
  { title: "Kids Water Play", desc: "A safe, colorful water play zone where children can splash, swim, and make lasting memories.", img: resort02 },
  { title: "Evening Lakeside Relaxation", desc: "Unwind by the lake at sunset, watch the lights reflect on the water, and let the gentle breeze carry your stress away.", img: resort04 },
];

const ExperiencesPage = () => (
  <main className="pt-20 pb-16 lg:pb-0">
    <section className="bg-primary py-16 sm:py-20">
      <div className="container-resort text-center">
        <p className="label-serif mb-3">Discover</p>
        <h1 className="heading-display text-primary-foreground">Resort Experiences</h1>
        <p className="font-body text-primary-foreground/70 mt-4 max-w-2xl mx-auto">
          From serene lake rides to garden trails, every moment here is designed for wonder.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-resort">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.title} delay={i * 0.1}>
              <div className="card-resort h-full">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={exp.img} alt={exp.title} className="w-full h-full object-cover img-zoom" loading="lazy" width={800} height={600} />
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-xl font-semibold text-foreground">{exp.title}</h2>
                  <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-muted section-padding">
      <div className="container-resort text-center">
        <ScrollReveal>
          <h2 className="heading-section text-foreground mb-4">Ready to Explore?</h2>
          <p className="text-body max-w-xl mx-auto mb-8">
            Book your stay and immerse yourself in the beauty of Dadu Bari.
          </p>
          <Link to="/rooms" className="btn-gold">Book Your Stay</Link>
        </ScrollReveal>
      </div>
    </section>
  </main>
);

export default ExperiencesPage;
