import gallery6 from "@/assets/gallery-6.jpg";
import logoReggae from "@/assets/logo-reggae.png";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-32">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative flex flex-col items-center gap-8">
            <img
              src={logoReggae}
              alt="Logo Reggae no Cristo"
              className="w-48 md:w-64 drop-shadow-2xl"
              loading="lazy"
            />
            <div className="relative w-full">
              <div className="absolute -inset-1 bg-gradient-reggae rounded-lg opacity-20 blur-xl" />
              <img
                src={gallery6}
                alt="Reggae no Cristo - evento no Anfiteatro do Alto do Cristo"
                className="relative rounded-lg w-full aspect-square object-cover"
                loading="lazy"
                width={800}
                height={800}
              />
            </div>
          </div>
          
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre o Evento</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black mt-2 mb-6 text-foreground">
              Reggae no
              <span className="text-gradient-reggae"> Cristo</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                O <strong className="text-foreground">Reggae no Cristo</strong> é um evento cultural que já faz parte 
                do calendário alternativo de Sobral. Realizado no Anfiteatro do Alto do Cristo, 
                reúne amantes do reggae e admiradores da boa música em uma celebração de 
                resistência cultural e artística.
              </p>
              <p>
                Com produção assinada pelo coletivo <strong className="text-foreground">Produção de Perifa</strong>, 
                o evento mistura música, cultura e descontração em um dos cenários mais simbólicos 
                da cidade, trazendo DJs, bandas e sound systems que representam a força da 
                cena reggae sobralense.
              </p>
              <p>
                O evento celebra a potência da periferia e transforma o Alto do Cristo em um 
                ponto de encontro para quem acredita na música como ferramenta de união e transformação social.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { number: "5+", label: "Edições realizadas" },
                { number: "6+", label: "Atrações por edição" },
                { number: "∞", label: "Vibrações positivas" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-heading font-black text-primary">{stat.number}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
