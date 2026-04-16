import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, alt: "Banner Reggae no Cristo — Onde o Som Vira Raiz" },
  { src: gallery2, alt: "DJ na pickup Pioneer no evento" },
  { src: gallery3, alt: "Voluntários fazendo coleta seletiva no evento" },
  { src: gallery4, alt: "Bingo reggae no evento" },
  { src: gallery5, alt: "Bar e drinks no evento" },
  { src: gallery6, alt: "O grupo reunido" },
];

const GallerySection = () => {
  return (
    <section id="galeria" className="py-20 md:py-32 bg-card">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Momentos</span>
          <h2 className="text-3xl md:text-5xl font-heading font-black mt-2 text-foreground">
            Nossa <span className="text-gradient-reggae">Galeria</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-lg ${
                i === 0 || i === 5 ? "row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={800}
                height={800}
                className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                  i === 0 ? "aspect-auto object-contain bg-black/50 p-2" : "aspect-square object-cover"
                }`}
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-foreground font-heading font-semibold text-sm">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
