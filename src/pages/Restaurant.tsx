import resort03 from "@/assets/resort-03.png";
import resort01 from "@/assets/resort-01.png";
import ScrollReveal from "@/components/ScrollReveal";

const dishes = [
  { name: "Kacchi Biryani", desc: "Traditional slow-cooked lamb biryani with aromatic spices", price: "৳650" },
  { name: "Hilsha Fish Curry", desc: "Fresh Hilsha in a rich mustard and turmeric gravy", price: "৳550" },
  { name: "Tandoori Chicken", desc: "Marinated chicken roasted in our traditional clay oven", price: "৳450" },
  { name: "Vegetable Platter", desc: "Seasonal garden vegetables with homemade dips", price: "৳350" },
  { name: "Mango Lassi", desc: "Creamy yogurt blended with fresh local mangoes", price: "৳150" },
  { name: "Firni Dessert", desc: "Traditional rice pudding with cardamom and pistachios", price: "৳200" },
];

const RestaurantPage = () => (
  <main className="pt-20 pb-16 lg:pb-0">
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <img src={resort03} alt="Resort restaurant outdoor dining" className="absolute inset-0 w-full h-full object-cover" width={1200} height={600} />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-center px-4">
        <p className="label-serif text-sand mb-3">Dining</p>
        <h1 className="heading-display text-white">Our Restaurant</h1>
        <p className="font-body text-white/80 mt-4 max-w-xl mx-auto">
          Farm-to-table dining amidst tropical gardens, where every meal tells a story.
        </p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-resort">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="label-serif mb-3">Chef's Selection</p>
            <h2 className="heading-section text-foreground">Signature Dishes</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {dishes.map((d, i) => (
            <ScrollReveal key={d.name} delay={i * 0.08}>
              <div className="p-5 rounded-xl border border-border hover:shadow-md transition-shadow bg-background">
                <div className="flex justify-between items-start">
                  <h3 className="font-heading text-lg font-semibold text-foreground">{d.name}</h3>
                  <span className="font-heading text-accent font-bold text-sm shrink-0 ml-3">{d.price}</span>
                </div>
                <p className="font-body text-sm text-muted-foreground mt-1">{d.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-primary section-padding">
      <div className="container-resort text-center">
        <ScrollReveal>
          <div className="mb-8 rounded-xl overflow-hidden aspect-[16/7] max-w-3xl mx-auto">
            <img src={resort01} alt="Resort aerial view" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <p className="label-serif mb-3">Hours</p>
          <h2 className="heading-section text-primary-foreground mb-6">Dining Hours</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {[
              { meal: "Breakfast", time: "7:00 – 10:00 AM" },
              { meal: "Lunch", time: "12:00 – 3:00 PM" },
              { meal: "Dinner", time: "6:00 – 10:00 PM" },
            ].map((m) => (
              <div key={m.meal} className="p-4 rounded-xl bg-primary-foreground/10 backdrop-blur">
                <p className="font-heading text-lg font-semibold text-primary-foreground">{m.meal}</p>
                <p className="font-body text-sm text-primary-foreground/70 mt-1">{m.time}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  </main>
);

export default RestaurantPage;
