export default function CTA() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Pronto para seu próximo projeto?</h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Entre em contato conosco e receba um orçamento personalizado
            </p>
          </div>

          {/* Contact Form */}
          <form className="space-y-6 max-w-2xl mx-auto w-full">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Seu nome"
                className="px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40 transition-colors"
              />
              <input
                type="email"
                placeholder="Seu email"
                className="px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40 transition-colors"
              />
            </div>
            <input
              type="text"
              placeholder="Tipo de projeto"
              className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40 transition-colors"
            />
            <textarea
              placeholder="Descreva seu projeto"
              rows={4}
              className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40 transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              Enviar Solicitação
            </button>
          </form>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8 border-t border-primary-foreground/20 pt-8 mt-8">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold">50+</div>
              <p className="text-primary-foreground/80">Projetos Realizados</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold">15+</div>
              <p className="text-primary-foreground/80">Anos de Experiência</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold">100%</div>
              <p className="text-primary-foreground/80">Clientes Satisfeitos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
