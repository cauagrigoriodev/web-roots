const events = [
  {
    date: "26",
    month: "ABR",
    title: "Reggae na Praça",
    location: "Praça do Alto do Cristo, Sobral",
    time: "19h",
  },
  {
    date: "10",
    month: "MAI",
    title: "Festival Cultural da Periferia",
    location: "Centro de Cultura, Sobral",
    time: "18h",
  },
  {
    date: "24",
    month: "MAI",
    title: "Noite Roots",
    location: "Bar do Zé, Alto do Cristo",
    time: "21h",
  },
  {
    date: "07",
    month: "JUN",
    title: "Reggae & Resistência",
    location: "Anfiteatro Municipal, Sobral",
    time: "20h",
  },
];

const EventsSection = () => {
  return (
    <section id="agenda" className="py-20 md:py-32">
      <div className="container max-w-3xl">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Próximos Shows</span>
          <h2 className="text-3xl md:text-5xl font-heading font-black mt-2 text-foreground">
            <span className="text-gradient-reggae">Agenda</span>
          </h2>
        </div>

        <div className="space-y-4">
          {events.map((event, i) => (
            <div
              key={i}
              className="flex items-center gap-6 p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors group"
            >
              <div className="text-center min-w-[60px]">
                <div className="text-2xl font-heading font-black text-primary leading-none">{event.date}</div>
                <div className="text-xs font-semibold text-secondary uppercase mt-1">{event.month}</div>
              </div>
              
              <div className="h-12 w-px bg-border" />
              
              <div className="flex-1">
                <h3 className="font-heading font-bold text-foreground group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  📍 {event.location} • 🕐 {event.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
