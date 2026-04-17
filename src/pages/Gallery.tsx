import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  {
    src: gallery1,
    alt: "Banner Reggae no Cristo — Onde o Som Vira Raiz",
    title: "Onde o Som Vira Raiz",
    caption:
      "Identidade visual oficial do Reggae no Cristo. Um chamado para a vibração roots no Anfiteatro do Alto do Cristo.",
  },
  {
    src: gallery2,
    alt: "DJ na pickup Pioneer no evento",
    title: "Som de Qualidade",
    caption:
      "DJ comandando a pickup Pioneer, garantindo a pedrada sonora do começo ao fim da festa.",
  },
  {
    src: gallery3,
    alt: "Voluntários fazendo coleta seletiva no evento",
    title: "Consciência e Cuidado",
    caption:
      "Voluntários atuando na coleta seletiva — porque reggae também é respeito com a natureza e com o lugar.",
  },
  {
    src: gallery4,
    alt: "Bingo reggae no evento",
    title: "Bingo Reggae",
    caption:
      "Momento de descontração e prêmios entre uma atração e outra. A galera se diverte enquanto espera o próximo som rolar.",
  },
  {
    src: gallery5,
    alt: "Bar e drinks no evento",
    title: "Bar Roots",
    caption:
      "Drinks gelados, atendimento atencioso e aquele clima de encontro entre amigos no bar do evento.",
  },
  {
    src: gallery6,
    alt: "Momentos do Reggae no Cristo",
    title: "Vibração Coletiva",
    caption:
      "Encontro, dança e energia roots — registros que mostram por que o Reggae no Cristo é tão especial.",
  },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected !== null ? images[selected] : null;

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
            <button
              key={i}
              onClick={() => setSelected(i)}
              className="group relative overflow-hidden rounded-lg aspect-square focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label={`Abrir imagem: ${img.title}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                <span className="text-foreground font-heading font-semibold text-sm text-center">{img.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden border-primary/20 bg-background">
          {current && (
            <div className="grid md:grid-cols-[1.6fr_1fr]">
              <div className="bg-black flex items-center justify-center">
                <img
                  src={current.src}
                  alt={current.alt}
                  className="w-full h-full max-h-[80vh] object-contain"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center gap-4">
                <span className="text-primary font-semibold text-xs uppercase tracking-wider">
                  Reggae no Cristo
                </span>
                <DialogTitle className="text-2xl md:text-3xl font-heading font-black text-foreground">
                  {current.title}
                </DialogTitle>
                <DialogDescription className="text-base text-muted-foreground leading-relaxed">
                  {current.caption}
                </DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
