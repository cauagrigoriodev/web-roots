const FooterSection = () => {
  return (
    <footer id="contato" className="py-16 bg-card border-t border-border">
      <div className="container text-center">
        <h2 className="text-2xl md:text-4xl font-heading font-black text-foreground mb-4">
          Conecte-se com o <span className="text-gradient-reggae">Reggae no Cristo</span>
        </h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          Siga nossas redes sociais e fique por dentro das próximas edições e novidades do evento.
        </p>

        <div className="flex justify-center gap-6 mb-12">
          {[
            { label: "Instagram", href: "https://www.instagram.com/reggaenocristo/", icon: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d={social.icon} />
              </svg>
            </a>
          ))}
        </div>

        <div className="h-px bg-gradient-reggae opacity-30 mb-8" />
        
        <p className="text-sm text-muted-foreground">
          © 2026 Reggae no Cristo — Anfiteatro do Alto do Cristo, Sobral - CE
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Produção: Produção de Perifa
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Projeto de extensão • Análise e Desenvolvimento de Sistemas — Anhanguera
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
