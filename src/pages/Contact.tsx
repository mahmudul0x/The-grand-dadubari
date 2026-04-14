import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  return (
    <main className="pt-20 pb-16 lg:pb-0">
      <section className="bg-primary py-16 sm:py-20">
        <div className="container-resort text-center">
          <p className="label-serif mb-3">Reach Out</p>
          <h1 className="heading-display text-primary-foreground">Contact Us</h1>
          <p className="font-body text-primary-foreground/70 mt-4">
            We'd love to hear from you. Let's plan your perfect getaway.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-resort">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal>
              <div>
                <h2 className="heading-section text-foreground mb-6">Get in Touch</h2>
                <div className="space-y-5 mb-8">
                  {[
                    { icon: MapPin, label: "Address", value: "Dadu Bari, Dinajpur, Rangpur Division, Bangladesh" },
                    { icon: Phone, label: "Phone", value: "+880 1700-000000" },
                    { icon: Mail, label: "Email", value: "info@granddadubari.com" },
                  ].map((c) => (
                    <div key={c.label} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <c.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-body text-sm font-semibold text-foreground">{c.label}</p>
                        <p className="font-body text-sm text-muted-foreground">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href="https://wa.me/8801700000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 text-white font-body font-medium px-5 py-2.5 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text" placeholder="Your Name" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="email" placeholder="Email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel" placeholder="Phone" value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <input
                    type="text" placeholder="Subject" value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <textarea
                  placeholder="Your message..." rows={5} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                />
                <button type="submit" className="btn-gold w-full py-3">Send Message</button>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section>
        <div className="aspect-[16/6]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.889!2d88.6363!3d25.6279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDM3JzQwLjQiTiA4OMKwMzgnMTAuNyJF!5e0!3m2!1sen!2sbd!4v1"
            width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade" title="Resort Location"
          />
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
