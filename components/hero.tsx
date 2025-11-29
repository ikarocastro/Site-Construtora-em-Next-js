export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/placeholder.svg?height=1080&width=1920&query=construção+moderna+projeto+arquitetura)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white text-balance leading-tight">
            Transformando Ideias em Estruturas
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto text-pretty">
            Soluções inovadoras em construção civil. Qualidade, expertise e compromisso com seus projetos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all transform hover:scale-105">
              Explorar Serviços
            </button>
            <button className="px-8 py-4 border-2 border-white text-white hover:bg-white/10 rounded-lg font-semibold transition-all">
              Ver Portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
