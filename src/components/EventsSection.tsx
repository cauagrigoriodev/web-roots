import { Instagram } from "lucide-react";

const events = [
  {
    time: "16h20",
    title: "DJ Werivelton",
    type: "DJ Set",
    instagram: "@weriveltonc",
    color: "🟢",
  },
  {
    time: "17h20",
    title: "DJ Kah Vieira",
    type: "DJ Set",
    instagram: "@kaiovieiradj",
    color: "🟡",
  },
  {
    time: "19h20",
    title: "DJ Gerardo Aragão",
    type: "DJ Set",
    instagram: "@aragorndj",
    color: "🔴",
  },
  {
    time: "20h20",
    title: "DJ Gordinho Roots",
    type: "DJ Set",
    instagram: "@djgroot.oficial",
    color: "🟢",
  },
  {
    time: "21h20",
    title: "Quebrada Roots Sound System",
    type: "Sound System",
    instagram: "@quebradarootssounds",
    color: "🟡",
  },
];

const EventsSection = () => {
  return (
    <section id="agenda" className="py-20 md:py-32">
      <div className="container max-w-3xl">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Programação</span>
          <h2 className="text-3xl md:text-5xl font-heading font-black mt-2 text-foreground">
            <span className="text-gradient-reggae">Edição Especial Dia do Trabalhador</span>
          </h2>
          <div className="mt-4 text-muted-foreground">
            <p className="text-lg font-semibold text-foreground">🗓️ Sexta-feira, 1º de Maio (Dia do Trabalhador)</p>
            <p>📍 Anfiteatro do Alto do Cristo — Sobral, CE</p>
            <p>⏰ A partir das 16h20</p>
          </div>
          <p className="mt-4 text-sm text-primary italic">
            ✊🏾 Reggae, resistência e celebração no ALTO DO CRISTO!
          </p>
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
                  <a
                    href={`https://instagram.com/${event.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir Instagram de ${event.title}`}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mt-1"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>{event.instagram}</span>
                  </a>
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
