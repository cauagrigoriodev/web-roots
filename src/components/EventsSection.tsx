const events = [
  {
    time: "16h20 – 17h20",
    title: "DJ Werivelton",
    type: "DJ Set",
    instagram: "@weriveltonc",
  },
  {
    time: "17h20 – 18h",
    title: "Banda Toque Primitivo",
    type: "Banda",
    instagram: "@toqueprimitivosobral",
  },
  {
    time: "18h – 19h",
    title: "Quebrada Roots Sound System",
    type: "Sound System",
    instagram: "@mary_jheni01 & @renandiasenoites",
  },
  {
    time: "19h – 20h",
    title: "Bingão do Reggae",
    type: "Interação",
    instagram: null,
  },
  {
    time: "20h – 21h",
    title: "Reggae de Quina",
    type: "Atração",
    instagram: "@reggaedequina",
  },
  {
    time: "21h – 22h",
    title: "DJ Gordinho Roots",
    type: "DJ Set",
    instagram: "@djgordinhoroots",
  },
];

const EventsSection = () => {
  return (
    <section id="agenda" className="py-20 md:py-32">
      <div className="container max-w-3xl">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Programação</span>
          <h2 className="text-3xl md:text-5xl font-heading font-black mt-2 text-foreground">
            <span className="text-gradient-reggae">5ª Edição</span>
          </h2>
          <div className="mt-4 text-muted-foreground">
            <p className="text-lg font-semibold text-foreground">06 de Setembro (Sábado)</p>
            <p>📍 Anfiteatro do Alto do Cristo — Sobral, CE</p>
            <p>⏰ A partir das 16h20</p>
          </div>
        </div>

        <div className="space-y-4">
          {events.map((event, i) => (
            <div
              key={i}
              className="flex items-center gap-6 p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors group"
            >
              <div className="text-center min-w-[100px]">
                <div className="text-sm font-heading font-bold text-primary leading-none">{event.time}</div>
                <div className="text-xs font-semibold text-secondary uppercase mt-1">{event.type}</div>
              </div>
              
              <div className="h-12 w-px bg-border" />
              
              <div className="flex-1">
                <h3 className="font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                {event.instagram && (
                  <p className="text-sm text-muted-foreground mt-1">
                    📱 {event.instagram}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-sm text-muted-foreground italic">
            Produção: <strong className="text-foreground">Produção de Perifa</strong>
          </p>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
