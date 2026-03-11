import { Scissors } from "lucide-react";

const TheCraft = () => {
  return (
    <section id="craft" className="py-24 lg:py-36 px-8 lg:px-16 xl:px-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-border" />
          <Scissors className="text-accent" size={18} />
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              The Craft
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl leading-[1.15] text-foreground">
              Modern Streetwear
              <br />
              <span className="italic text-gold">Meets</span> Classic
              <br />
              Gentlemen
            </h2>
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <p className="font-sans text-base leading-relaxed text-muted-foreground">
              Every cut tells a story. At Future Cutz, we blend the precision of old-school barbering
              with the edge of modern style. Our barbers don't just cut hair — they sculpt confidence.
            </p>
            <blockquote className="border-l-2 border-gold pl-6 py-2">
              <p className="font-serif text-lg italic text-foreground">
                "The details are not the details. They make the design."
              </p>
              <cite className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground mt-2 block not-italic">
                — Charles Eames
              </cite>
            </blockquote>
            <p className="font-sans text-base leading-relaxed text-muted-foreground">
              From skin fades to beard sculpting, every service is performed with surgical precision
              and an artist's eye. Your look is our legacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheCraft;
