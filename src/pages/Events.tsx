import { useState } from "react";
import resort01 from "@/assets/resort-01.png";
import resort03 from "@/assets/resort-03.png";
import resort06 from "@/assets/resort-06.png";
import ScrollReveal from "@/components/ScrollReveal";

const events = [
  {
    title: "Wedding Events",
    desc: "Create your dream wedding amidst nature. Our lush gardens and lake-side venues provide a magical backdrop for your special day. We offer complete wedding packages including decor, catering, and entertainment.",
    img: resort01,
    packages: ["Intimate (50 guests) — ৳150,000", "Classic (150 guests) — ৳350,000", "Grand (300+ guests) — Custom"],
  },
  {
    title: "Corporate Meetings",
    desc: "Host productive off-site meetings in a refreshing natural setting. Conference facilities, team-building activities, and premium catering available.",
    img: resort03,
    packages: ["Half-day package — ৳25,000", "Full-day package — ৳45,000", "Multi-day retreat — Custom"],
  },
  {
    title: "Birthday & Picnic Packages",
    desc: "Celebrate special occasions or enjoy a fun family day out with our curated picnic and birthday packages amidst tropical greenery.",
    img: resort06,
    packages: ["Picnic Package (10 pax) — ৳8,000", "Birthday Party (30 pax) — ৳25,000", "Premium Party (50 pax) — ৳40,000"],
  },
];

const EventsPage = () => {
  const [inquiry, setInquiry] = useState({ name: "", email: "", event: "", message: "" });

  return (
    <main className="pt-20 pb-16 lg:pb-0">
      <section className="bg-primary py-16 sm:py-20">
        <div className="container-resort text-center">
          <p className="label-serif mb-3">Celebrate</p>
          <h1 className="heading-display text-primary-foreground">Events & Packages</h1>
          <p className="font-body text-primary-foreground/70 mt-4 max-w-2xl mx-auto">
            From intimate weddings to corporate retreats, let nature be your venue.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-resort space-y-20">
          {events.map((evt, i) => (
            <ScrollReveal key={evt.title}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                <div className={`rounded-xl overflow-hidden aspect-[16/10] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img src={evt.img} alt={evt.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="heading-section text-foreground">{evt.title}</h2>
                  <p className="text-body mt-4">{evt.desc}</p>
                  <div className="mt-6 space-y-2">
                    <p className="label-serif text-xs">Packages</p>
                    {evt.packages.map((p) => (
                      <div key={p} className="font-body text-sm text-foreground bg-muted px-4 py-2.5 rounded-lg">{p}</div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-muted section-padding">
        <div className="container-resort max-w-2xl">
          <ScrollReveal>
            <div className="text-center mb-10">
              <p className="label-serif mb-3">Get in Touch</p>
              <h2 className="heading-section text-foreground">Event Inquiry</h2>
            </div>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Your Name"
                value={inquiry.name}
                onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={inquiry.email}
                onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <select
                value={inquiry.event}
                onChange={(e) => setInquiry({ ...inquiry, event: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="">Select Event Type</option>
                <option>Wedding</option>
                <option>Corporate Meeting</option>
                <option>Birthday Party</option>
                <option>Picnic</option>
                <option>Other</option>
              </select>
              <textarea
                placeholder="Tell us about your event..."
                rows={4}
                value={inquiry.message}
                onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
              />
              <button type="submit" className="btn-gold w-full py-3">Send Inquiry</button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};

export default EventsPage;
