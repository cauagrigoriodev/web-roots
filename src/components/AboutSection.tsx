import gallery6 from "@/assets/gallery-6.jpg";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-32">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-reggae rounded-lg opacity-20 blur-xl" />
            <img
              src={gallery6}
              alt="O grupo Raízes do Reggae"
              className="relative rounded-lg w-full aspect-square object-cover"
              loading="lazy"
              width={800}
              height={800}
            />
          </div>
          
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nossa História</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black mt-2 mb-6 text-foreground">
              Nascidos no
              <span className="text-gradient-reggae"> Alto do Cristo</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                O grupo <strong className="text-foreground">Raízes do Reggae</strong> surgiu nas ruas do bairro Alto do Cristo, 
                em Sobral, Ceará, como expressão cultural e artística da juventude periférica.
              </p>
              <p>
                Inspirados pela tradição do reggae roots e pela realidade da comunidade, 
                o grupo utiliza a música como ferramenta de transformação social, levando 
                mensagens de paz, resistência e consciência para os palcos de Sobral e região.
              </p>
              <p>
                Com raízes fincadas na cultura popular nordestina e na vibração jamaicana, 
                o grupo representa a força da periferia e a potência da arte como agente de mudança.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { number: "5+", label: "Anos de estrada" },
                { number: "50+", label: "Shows realizados" },
                { number: "10k+", label: "Seguidores" },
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
