import heroImage from "@/assets/hero-fade.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row pt-16">
      {/* Left: Text */}
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 xl:px-24 py-16 lg:py-0">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 animate-fade-in">
          Est. 2024 — Premium Grooming
        </p>
        <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl leading-[1.1] text-foreground animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
          Where
          <br />
          <span className="italic text-gold">Precision</span>
          <br />
          Meets Style
        </h1>
        <div className="mt-10 animate-fade-in" style={{ animationDelay: "0.6s", opacity: 0 }}>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-sans text-xs tracking-[0.2em] uppercase bg-primary text-primary-foreground px-10 py-4 hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Book Your Session
          </a>
        </div>
      </div>

      {/* Right: Image */}
      <div className="flex-1 relative min-h-[60vh] lg:min-h-0 animate-slide-in-right" style={{ animationDelay: "0.3s", opacity: 0 }}>
        <img
          src={heroImage}
          alt="Premium skin fade haircut"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
