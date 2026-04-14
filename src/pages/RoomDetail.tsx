import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Users, Maximize, CalendarIcon, Check } from "lucide-react";
import { rooms } from "@/data/rooms";
import ScrollReveal from "@/components/ScrollReveal";

const RoomDetailPage = () => {
  const { id } = useParams();
  const room = rooms.find((r) => r.id === id);

  if (!room) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-section text-foreground">Room not found</h1>
          <Link to="/rooms" className="btn-gold mt-6 inline-block">Back to Rooms</Link>
        </div>
      </main>
    );
  }

  const otherRooms = rooms.filter((r) => r.id !== id);

  return (
    <main className="pt-20 pb-16 lg:pb-0">
      <div className="container-resort py-6">
        <Link to="/rooms" className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Rooms
        </Link>
      </div>

      <section className="container-resort">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="rounded-xl overflow-hidden aspect-[16/10]">
              <img src={room.image} alt={room.name} className="w-full h-full object-cover" width={800} height={600} />
            </div>

            <div className="mt-8">
              <span className="label-serif">{room.category}</span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2">{room.name}</h1>
              <div className="flex items-center gap-4 mt-3 text-sm font-body text-muted-foreground">
                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> Up to {room.maxGuests} guests</span>
                <span className="flex items-center gap-1"><Maximize className="w-4 h-4" /> {room.size}</span>
              </div>
              <p className="text-body mt-6">{room.description}</p>
            </div>

            <ScrollReveal>
              <div className="mt-10">
                <h2 className="font-heading text-2xl font-semibold text-foreground mb-6">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {room.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2 font-body text-sm text-foreground">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Sidebar booking panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 glass rounded-xl p-6 space-y-6">
              <div>
                <span className="font-heading text-3xl font-bold text-accent">৳{room.price.toLocaleString()}</span>
                <span className="text-sm font-body text-muted-foreground"> /night</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="label-serif text-xs mb-1.5 block">Check In</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="date" className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  </div>
                </div>
                <div>
                  <label className="label-serif text-xs mb-1.5 block">Check Out</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="date" className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  </div>
                </div>
                <div>
                  <label className="label-serif text-xs mb-1.5 block">Guests</label>
                  <select className="w-full px-3 py-2.5 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent">
                    {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button className="btn-gold w-full py-3 text-base">
                Book This Room
              </button>
              <p className="font-body text-xs text-center text-muted-foreground">
                No payment required • Free cancellation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Rooms */}
      <section className="section-padding">
        <div className="container-resort">
          <h2 className="heading-section text-foreground mb-8">Other Rooms</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherRooms.map((r) => (
              <Link key={r.id} to={`/rooms/${r.id}`} className="card-resort">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={r.image} alt={r.name} className="w-full h-full object-cover img-zoom" loading="lazy" width={800} height={600} />
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-base font-semibold text-foreground">{r.name}</h3>
                  <span className="font-heading text-accent font-bold text-sm">৳{r.price.toLocaleString()}/night</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default RoomDetailPage;
