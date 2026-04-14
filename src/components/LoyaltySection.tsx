import { Crown, Gift, Star, Percent } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const tiers = [
  {
    icon: Star,
    name: "Explorer",
    requirement: "1–2 stays",
    color: "bg-muted",
    perks: ["5% off future bookings", "Welcome drink on arrival", "Early check-in (subject to availability)"],
  },
  {
    icon: Gift,
    name: "Adventurer",
    requirement: "3–5 stays",
    color: "bg-accent/10",
    perks: ["10% off all bookings", "Free room upgrade", "Complimentary breakfast", "Late checkout"],
    featured: true,
  },
  {
    icon: Crown,
    name: "Royal Guest",
    requirement: "6+ stays",
    color: "bg-primary/5",
    perks: ["15% off all bookings", "Free VIP suite upgrade", "Spa & dining credits", "Exclusive event invites", "Personal concierge"],
  },
];

const LoyaltySection = () => (
  <section className="section-padding">
    <div className="container-resort">
      <ScrollReveal>
        <div className="text-center mb-12">
          <p className="label-serif mb-3">Rewards</p>
          <h2 className="heading-section text-foreground">Dadu Bari Loyalty Program</h2>
          <p className="text-body mt-3 max-w-2xl mx-auto">
            Every stay brings you closer to exclusive perks. Join our loyalty program and unlock premium rewards.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {tiers.map((tier, i) => (
          <ScrollReveal key={tier.name} delay={i * 0.12}>
            <div
              className={`relative rounded-2xl p-6 sm:p-8 ${tier.color} border ${
                tier.featured ? "border-accent shadow-lg ring-1 ring-accent/20" : "border-border"
              } h-full flex flex-col`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-body font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center mb-4">
                <tier.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">{tier.name}</h3>
              <p className="font-body text-xs text-muted-foreground mt-1 mb-5">{tier.requirement}</p>
              <ul className="space-y-2.5 flex-1">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2 font-body text-sm text-foreground">
                    <Percent className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" />
                    {perk}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-6 w-full py-2.5 rounded-lg font-body font-semibold text-sm transition-all ${
                  tier.featured
                    ? "btn-gold"
                    : "border border-accent text-accent hover:bg-accent/5"
                }`}
              >
                Join {tier.name}
              </button>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default LoyaltySection;
