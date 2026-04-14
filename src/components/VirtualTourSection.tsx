import { Compass, Play } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import heroImg from "@/assets/hero-resort.jpg";

const VirtualTourSection = () => (
  <section className="section-padding bg-muted">
    <div className="container-resort">
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="label-serif mb-3">Immersive</p>
            <h2 className="heading-section text-foreground">
              Virtual 360° Tour
            </h2>
            <p className="text-body mt-4">
              Can't visit in person just yet? Explore every corner of our resort from the comfort of your screen.
              Walk through our lush gardens, peek inside our cottages, and feel the serenity of the lake — all in
              an immersive 360° experience.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              {["Lake & Gardens", "Cottages", "Restaurant", "Event Venues"].map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background font-body text-sm text-foreground"
                >
                  <Compass className="w-4 h-4 text-accent" />
                  {area}
                </div>
              ))}
            </div>
            <button className="btn-gold mt-8 flex items-center gap-2">
              <Play className="w-4 h-4" /> Start Virtual Tour
            </button>
          </div>

          {/* 360° placeholder visual */}
          <div className="relative rounded-2xl overflow-hidden aspect-square max-w-md mx-auto lg:ml-auto">
            <img
              src={heroImg}
              alt="Virtual tour preview"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="relative">
                {/* Pulsing ring */}
                <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-accent animate-ping opacity-30" />
                <div className="w-20 h-20 rounded-full bg-accent/80 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:bg-accent transition-colors">
                  <Play className="w-8 h-8 text-accent-foreground ml-1" />
                </div>
              </div>
            </div>
            {/* 360 badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <Compass className="w-4 h-4 text-accent animate-spin" style={{ animationDuration: "8s" }} />
              <span className="font-body text-xs font-semibold text-foreground">360° View</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default VirtualTourSection;
