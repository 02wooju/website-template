import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";

const images = [
  { src: gallery1, alt: "Barber at work", className: "row-span-2" },
  { src: gallery2, alt: "Beard detail", className: "" },
  { src: gallery5, alt: "Shop interior", className: "col-span-2" },
  { src: gallery3, alt: "Client in chair", className: "row-span-2" },
  { src: gallery4, alt: "Barber tools", className: "" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 lg:py-36 bg-primary">
      <div className="px-8 lg:px-16 xl:px-24 max-w-7xl mx-auto">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary-foreground/50 mb-4">
          Portfolio
        </p>
        <h2 className="font-serif text-4xl lg:text-5xl text-primary-foreground mb-16">
          The <span className="italic text-gold">Lookbook</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[260px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`overflow-hidden group ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
