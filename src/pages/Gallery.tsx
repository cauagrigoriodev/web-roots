import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  { src: gallery6, alt: "Momentos do Reggae no Cristo" },
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-background py-20 md:py-28">
      <div className="container">
        <div className="mb-10 flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Momentos</span>
            <h1 className="text-3xl md:text-5xl font-heading font-black mt-2 text-foreground">
              Galeria <span className="text-gradient-reggae">Completa</span>
            </h1>
          </div>
          <Button asChild variant="outline">
            <Link to="/#galeria">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <div key={i} className="group relative overflow-hidden rounded-lg aspect-square">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                <span className="text-foreground font-heading font-semibold text-sm text-center">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
