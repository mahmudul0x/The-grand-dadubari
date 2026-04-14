import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, Tag, X } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const OFFER_END = new Date("2026-06-30T23:59:59");

const calcTimeLeft = () => {
  const diff = OFFER_END.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const SeasonalOfferBanner = () => {
  const [time, setTime] = useState(calcTimeLeft);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (dismissed) return null;

  return (
    <ScrollReveal>
      <section className="container-resort my-8">
        <div className="relative bg-gradient-to-r from-primary to-forest rounded-2xl p-6 sm:p-8 overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent/10" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-accent/5" />

          <button
            onClick={() => setDismissed(true)}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1 rounded-full text-xs font-body font-semibold mb-3">
                <Tag className="w-3 h-3" /> SUMMER SPECIAL
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground">
                30% Off All Cottages
              </h2>
              <p className="font-body text-sm text-primary-foreground/70 mt-2 max-w-md">
                Book before the summer rush and enjoy our lush gardens at their most beautiful. Valid for stays until August 2026.
              </p>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              {[
                { val: time.days, label: "Days" },
                { val: time.hours, label: "Hrs" },
                { val: time.minutes, label: "Min" },
                { val: time.seconds, label: "Sec" },
              ].map((u) => (
                <div key={u.label} className="text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-primary-foreground/10 backdrop-blur flex items-center justify-center">
                    <span className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground">
                      {String(u.val).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="font-body text-xs text-primary-foreground/60 mt-1">{u.label}</p>
                </div>
              ))}
            </div>

            <Link to="/rooms" className="btn-gold shrink-0">
              Claim Offer
            </Link>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default SeasonalOfferBanner;
