import { useState } from "react";
import { Menu, X } from "lucide-react";

const BOOKING_URL = "#";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-6 lg:px-12">
        <a href="#" className="font-serif text-lg tracking-widest uppercase text-foreground">
          Future Cutz
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#craft" className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            The Craft
          </a>
          <a href="#gallery" className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            Gallery
          </a>
          <a href="#contact" className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs tracking-[0.2em] uppercase bg-accent text-accent-foreground px-6 py-2.5 hover:opacity-90 transition-opacity"
          >
            Reserve
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-b border-border px-6 pb-6 space-y-4">
          <a href="#craft" onClick={() => setOpen(false)} className="block font-sans text-sm tracking-[0.15em] uppercase text-muted-foreground">The Craft</a>
          <a href="#gallery" onClick={() => setOpen(false)} className="block font-sans text-sm tracking-[0.15em] uppercase text-muted-foreground">Gallery</a>
          <a href="#contact" onClick={() => setOpen(false)} className="block font-sans text-sm tracking-[0.15em] uppercase text-muted-foreground">Contact</a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-sans text-sm tracking-[0.15em] uppercase bg-accent text-accent-foreground px-6 py-3 text-center"
          >
            Reserve
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
