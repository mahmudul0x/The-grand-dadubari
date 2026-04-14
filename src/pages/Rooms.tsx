import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, ChevronRight } from "lucide-react";
import { rooms } from "@/data/rooms";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["All", "Family Cottage", "VIP Suite", "Couple Room", "Budget Room"];

const RoomsPage = () => {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? rooms : rooms.filter((r) => r.category === filter);

  return (
    <main className="pt-20 pb-16 lg:pb-0">
      <section className="bg-primary py-16 sm:py-20">
        <div className="container-resort text-center">
          <p className="label-serif mb-3">Accommodations</p>
          <h1 className="heading-display text-primary-foreground">Rooms & Cottages</h1>
          <p className="font-body text-primary-foreground/70 mt-4 max-w-2xl mx-auto">
            Each room is a sanctuary designed to harmonize comfort with nature.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-resort">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-300 ${
                  filter === cat
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {filtered.map((room, i) => (
              <ScrollReveal key={room.id} delay={i * 0.1}>
                <Link to={`/rooms/${room.id}`} className="card-resort flex flex-col md:flex-row">
                  <div className="md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden">
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover img-zoom" loading="lazy" width={800} height={600} />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="label-serif text-xs">{room.category}</span>
                      <h2 className="font-heading text-xl font-semibold text-foreground mt-1">{room.name}</h2>
                      <p className="font-body text-sm text-muted-foreground mt-2">{room.shortDesc}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {room.amenities.slice(0, 4).map((a) => (
                          <span key={a} className="text-xs font-body bg-muted px-2 py-1 rounded">{a}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <div>
                        <span className="font-heading text-xl font-bold text-accent">৳{room.price.toLocaleString()}</span>
                        <span className="text-xs font-body text-muted-foreground"> /night</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground font-body">
                        <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {room.maxGuests}</span>
                        <span className="text-accent font-medium flex items-center gap-1">View <ChevronRight className="w-3 h-3" /></span>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default RoomsPage;
