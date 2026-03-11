import { MapPin, Clock, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="py-24 lg:py-32 px-8 lg:px-16 xl:px-24 border-t border-border">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-16">
        <div>
          <h3 className="font-serif text-2xl text-foreground mb-6">Future Cutz</h3>
          <p className="font-sans text-sm text-muted-foreground leading-relaxed">
            Premium barbershop experience. Where precision meets style, every single time.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
            <p className="font-sans text-sm text-muted-foreground">
              123 Main Street<br />
              Your City, ST 12345
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Clock size={16} className="text-accent mt-0.5 shrink-0" />
            <div className="font-sans text-sm text-muted-foreground">
              <p>Mon – Fri: 9am – 7pm</p>
              <p>Sat: 9am – 5pm</p>
              <p>Sun: Closed</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground">Follow Us</p>
          <a
            href="https://instagram.com/futurecutz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans text-sm text-foreground hover:text-accent transition-colors"
          >
            <Instagram size={16} />
            @futurecutz
          </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-20 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-sans text-xs text-muted-foreground">
          © {new Date().getFullYear()} Future Cutz Barbershop. All rights reserved.
        </p>
        <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-muted-foreground/60">
          Powered by uHyve
        </p>
      </div>
    </footer>
  );
};

export default Footer;
