import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, TreePine, Heart, Sparkles, Star, ChevronRight, MapPin, ChevronLeft, ChevronRight as ChevronRightIcon } from "lucide-react";
import resort01 from "@/assets/resort-01.png";
import resort02 from "@/assets/resort-02.png";
import resort04 from "@/assets/resort-04.png";
import resort05 from "@/assets/resort-05.png";
import resort06 from "@/assets/resort-06.png";
import resort07 from "@/assets/resort-07.png";
import resort08 from "@/assets/resort-08.png";
import resort03 from "@/assets/resort-03.png";
import roomCottage from "@/assets/room-cottage.jpg";
import roomVip from "@/assets/room-vip.jpg";
import roomCouple from "@/assets/room-couple.jpg";
import roomBudget from "@/assets/room-budget.jpg";
import BookingWidget from "@/components/BookingWidget";
import ScrollReveal from "@/components/ScrollReveal";
import ImageCarousel from "@/components/ImageCarousel";
import SeasonalOfferBanner from "@/components/SeasonalOfferBanner";
import VirtualTourSection from "@/components/VirtualTourSection";
import LoyaltySection from "@/components/LoyaltySection";

// Hero slider images
const heroSlides = [
  { src: resort01, alt: "Aerial view of resort pool and gardens" },
  { src: resort04, alt: "Evening lake view with lit cottages" },
  { src: resort08, alt: "Winding river pool through tropical gardens" },
  { src: resort07, alt: "Crystal clear swimming pool surrounded by nature" },
];

const featuredRooms = [
  { id: "family-cottage", name: "Family Garden Cottage", price: "৳8,500", img: roomCottage, desc: "Spacious cottage with lush garden views" },
  { id: "vip-suite", name: "Royal VIP Suite", price: "৳15,000", img: roomVip, desc: "Premium suite with panoramic nature views" },
  { id: "couple-retreat", name: "Romantic Couple Retreat", price: "৳6,500", img: roomCouple, desc: "Intimate room for unforgettable moments" },
  { id: "comfort-room", name: "Comfort Standard", price: "৳3,500", img: roomBudget, desc: "Quality comfort at an accessible price" },
];

const carouselImages = [
  { src: resort01, alt: "Aerial resort pool view" },
  { src: resort02, alt: "Kids pool and water play area" },
  { src: resort04, alt: "Evening cottages by the lake" },
  { src: resort05, alt: "Garden pathways and landscapes" },
  { src: resort06, alt: "Nature walk trails" },
  { src: resort07, alt: "Swimming pool with lush greenery" },
  { src: resort08, alt: "Winding river pool" },
];

const experiences = [
  { title: "Pool & Water Activities", img: resort07, desc: "Dive into crystal-clear pools surrounded by tropical gardens" },
  { title: "Nature Trails & Gardens", img: resort06, desc: "Wander through lush tropical gardens and scenic pathways" },
];

const whyUs = [
  { icon: Shield, title: "Clean & Safe", desc: "Hygiene-first approach with sanitized spaces" },
  { icon: Heart, title: "Family Friendly", desc: "Activities and spaces for all ages" },
  { icon: TreePine, title: "Natural Setting", desc: "Immersed in lush greenery and fresh air" },
  { icon: Sparkles, title: "Affordable Luxury", desc: "Premium experience at accessible prices" },
];

const testimonials = [
  { name: "Rashid Ahmed", rating: 5, text: "An absolute gem in Dinajpur! The cottages are beautiful, the lake is serene, and the staff is incredibly welcoming. Best family getaway.", location: "Dhaka" },
  { name: "Fatima Begum", rating: 5, text: "We hosted our anniversary here and it was magical. The couple retreat room exceeded our expectations. Will definitely return!", location: "Rangpur" },
  { name: "Kamal Hossain", rating: 4, text: "Great value for money. The natural surroundings are breathtaking and the restaurant serves delicious local cuisine.", location: "Bogura" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
  <main className="pb-16 lg:pb-0">
    {/* Hero with Slider */}
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Slider Images */}
      <AnimatePresence mode="wait">
        <motion.img
          key={currentSlide}
          src={heroSlides[currentSlide].src}
          alt={heroSlides[currentSlide].alt}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          width={1920}
          height={1080}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      
      {/* Slider Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all"
        aria-label="Next slide"
      >
        <ChevronRightIcon className="w-6 h-6" />
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === currentSlide ? "bg-accent w-8" : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="label-serif text-sand mb-4"
        >
          Dinajpur, Bangladesh
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          Experience Nature.
          <br />
          <span className="italic text-sand">Enjoy Luxury.</span>
          <br />
          Stay Peacefully.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="font-body text-white/80 text-lg sm:text-xl mb-8 max-w-2xl mx-auto"
        >
          A luxury eco resort where tranquil lake views, lush gardens, and warm hospitality create unforgettable memories.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/rooms" className="btn-gold text-base px-8 py-3.5">
            Book Now
          </Link>
          <Link to="/rooms" className="btn-outline-light text-base px-8 py-3.5">
            Explore Rooms
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Booking Widget */}
    <div className="container-resort">
      <BookingWidget />
    </div>

    {/* Seasonal Offer Banner */}
    <SeasonalOfferBanner />

    {/* Auto-play Image Carousel */}
    <section className="section-padding pb-0">
      <div className="container-resort">
        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="label-serif mb-3">Resort Highlights</p>
            <h2 className="heading-section text-foreground">A Glimpse of Paradise</h2>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <ImageCarousel images={carouselImages} interval={4500} />
        </ScrollReveal>
      </div>
    </section>

    {/* Featured Rooms */}
    <section className="section-padding">
      <div className="container-resort">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="label-serif mb-3">Accommodations</p>
            <h2 className="heading-section text-foreground">Rooms & Cottages</h2>
            <p className="text-body mt-3 max-w-2xl mx-auto">
              From garden cottages to premium suites, find your perfect sanctuary.
            </p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredRooms.map((room, i) => (
            <ScrollReveal key={room.id} delay={i * 0.1}>
              <Link to={`/rooms/${room.id}`} className="card-resort block">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={room.img} alt={room.name} className="w-full h-full object-cover img-zoom" loading="lazy" width={800} height={600} />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-foreground">{room.name}</h3>
                  <p className="font-body text-sm text-muted-foreground mt-1">{room.desc}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="font-heading text-accent font-bold">{room.price}<span className="text-xs font-body text-muted-foreground font-normal"> /night</span></span>
                    <span className="text-sm font-body text-accent flex items-center gap-1">
                      Details <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Virtual Tour */}
    <VirtualTourSection />

    {/* Experiences Preview */}
    <section className="bg-primary">
      <div className="container-resort section-padding">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="label-serif mb-3">Discover</p>
            <h2 className="heading-section text-primary-foreground">Resort Experiences</h2>
            <p className="font-body text-primary-foreground/70 mt-3 max-w-2xl mx-auto">
              Immerse yourself in the beauty and tranquility of our natural surroundings.
            </p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.title} delay={i * 0.15}>
              <div className="group relative rounded-xl overflow-hidden aspect-[16/10]">
                <img src={exp.img} alt={exp.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" width={800} height={600} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <h3 className="font-heading text-2xl font-bold text-white">{exp.title}</h3>
                  <p className="font-body text-white/80 mt-2">{exp.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/experiences" className="btn-gold">
            All Experiences
          </Link>
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="section-padding">
      <div className="container-resort">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="label-serif mb-3">Why Us</p>
            <h2 className="heading-section text-foreground">Why Choose Grand Dadu Bari</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyUs.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="text-center p-6 rounded-xl hover:bg-muted transition-colors duration-300">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground mt-2">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Loyalty Program */}
    <LoyaltySection />

    {/* Testimonials */}
    <section className="bg-muted">
      <div className="container-resort section-padding">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="label-serif mb-3">Guest Stories</p>
            <h2 className="heading-section text-foreground">What Our Guests Say</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <div className="bg-background rounded-xl p-6 shadow-sm">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="font-body text-sm text-muted-foreground italic leading-relaxed">"{t.text}"</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading text-sm font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="font-body text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* CTA Banner */}
    <section className="relative py-24 overflow-hidden">
      <img src={resort04} alt="Resort evening view" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative z-10 text-center px-4">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Book Your Peaceful Escape Today
          </h2>
          <p className="font-body text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Limited availability during peak season. Reserve your preferred dates now.
          </p>
          <Link to="/rooms" className="btn-gold text-lg px-10 py-4">
            Reserve Now
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* Location */}
    <section className="section-padding">
      <div className="container-resort">
        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="label-serif mb-3">Find Us</p>
            <h2 className="heading-section text-foreground">Our Location</h2>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="rounded-xl overflow-hidden shadow-md aspect-[16/7]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.889!2d88.6363!3d25.6279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDM3JzQwLjQiTiA4OMKwMzgnMTAuNyJF!5e0!3m2!1sen!2sbd!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Resort Location"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  </main>
  );
};

export default Index;
