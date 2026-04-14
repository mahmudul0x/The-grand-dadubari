import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container-resort py-16 lg:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="font-heading text-2xl font-bold mb-4">The Grand Dadu Bari</h3>
          <p className="font-body text-sm leading-relaxed opacity-80">
            A luxury eco resort nestled in the heart of Dinajpur, Bangladesh. 
            Experience nature, enjoy luxury, stay peacefully.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[
              { label: "Rooms & Cottages", path: "/rooms" },
              { label: "Experiences", path: "/experiences" },
              { label: "Restaurant", path: "/restaurant" },
              { label: "Gallery", path: "/gallery" },
              { label: "Events", path: "/events" },
            ].map((l) => (
              <Link key={l.path} to={l.path} className="text-sm opacity-70 hover:opacity-100 transition-opacity font-body">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-sm font-body opacity-80">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Dadu Bari, Dinajpur, Rangpur Division, Bangladesh</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" />
              <span>+880 1700-000000</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0" />
              <span>info@granddadubari.com</span>
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Hours</h4>
          <div className="text-sm font-body opacity-80 space-y-1">
            <p>Check-in: 2:00 PM</p>
            <p>Check-out: 12:00 PM</p>
            <p>Restaurant: 7AM – 10PM</p>
            <p>Front Desk: 24/7</p>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm font-body opacity-60">
        © {new Date().getFullYear()} The Grand Dadu Bari Park Resort. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
