import { useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import resort01 from "@/assets/resort-01.png";
import resort02 from "@/assets/resort-02.png";
import resort03 from "@/assets/resort-03.png";
import resort04 from "@/assets/resort-04.png";
import resort05 from "@/assets/resort-05.png";
import resort06 from "@/assets/resort-06.png";
import resort07 from "@/assets/resort-07.png";
import resort08 from "@/assets/resort-08.png";
import roomCottage from "@/assets/room-cottage.jpg";
import roomVip from "@/assets/room-vip.jpg";
import roomCouple from "@/assets/room-couple.jpg";
import ScrollReveal from "@/components/ScrollReveal";

const allImages = [
  { src: resort01, cat: "Pools", alt: "Aerial view of resort pool and gardens" },
  { src: resort02, cat: "Pools", alt: "Kids pool and water play area" },
  { src: resort03, cat: "Dining", alt: "Outdoor catering setup" },
  { src: resort04, cat: "Night View", alt: "Evening cottages by the lake" },
  { src: resort05, cat: "Gardens", alt: "Garden pathways and landscapes" },
  { src: resort06, cat: "Gardens", alt: "Nature walk trails" },
  { src: resort07, cat: "Pools", alt: "Crystal clear swimming pool" },
  { src: resort08, cat: "Pools", alt: "Winding river pool through gardens" },
  { src: roomCottage, cat: "Rooms", alt: "Family Garden Cottage" },
  { src: roomVip, cat: "Rooms", alt: "Royal VIP Suite" },
  { src: roomCouple, cat: "Rooms", alt: "Romantic Couple Retreat" },
];

const cats = ["All", "Pools", "Gardens", "Rooms", "Dining", "Night View"];

const GalleryPage = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const filtered = filter === "All" ? allImages : allImages.filter((i) => i.cat === filter);

  return (
    <main className="pt-20 pb-16 lg:pb-0">
      <section className="bg-primary py-16 sm:py-20">
        <div className="container-resort text-center">
          <p className="label-serif mb-3">Visual Journey</p>
          <h1 className="heading-display text-primary-foreground">Gallery</h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-resort">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all ${
                  filter === c ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((img, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 0.08}>
                <div
                  className="break-inside-avoid rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => setLightbox(i)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover img-zoom"
                    loading="lazy"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-4 right-4 text-white/80 hover:text-white" onClick={() => setLightbox(null)}>
              <X className="w-8 h-8" />
            </button>
            <img
              src={filtered[lightbox]?.src}
              alt={filtered[lightbox]?.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default GalleryPage;
