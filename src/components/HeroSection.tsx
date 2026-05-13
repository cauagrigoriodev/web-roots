import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Show de reggae ao vivo no Anfiteatro do Alto do Cristo"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero-overlay)" }} />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/20 text-primary border border-primary/30">
            Edição Especial Dia do Trabalhador • Anfiteatro do Alto do Cristo
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-heading mb-6 animate-fade-in-up text-foreground leading-tight">
          Reggae no
          <span className="block text-gradient-reggae">Cristo</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          ✊🏾 Reggae, resistência e celebração no coração do Alto do Cristo. 
          Chegue cedo, traga sua vibe e suba o Cristo com a gente!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <a
            href="#agenda"
            className="px-8 py-4 rounded-lg font-semibold font-heading bg-primary text-primary-foreground hover:opacity-90 transition-opacity animate-pulse-glow"
          >
            Próxima Edição
          </a>
          <a
            href="#sobre"
            className="px-8 py-4 rounded-lg font-semibold font-heading border border-foreground/20 text-foreground hover:bg-foreground/10 transition-colors"
          >
            Conheça o Evento
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
