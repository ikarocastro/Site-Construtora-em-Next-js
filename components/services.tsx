const services = [
  {
    id: 1,
    title: "Projetos Residenciais",
    description: "Casas modernas e confortáveis, personalizadas para sua família.",
    icon: "🏠",
    color: "from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
  },
  {
    id: 2,
    title: "Construções Comerciais",
    description: "Espaços funcionais para impulsionar seu negócio.",
    icon: "🏢",
    color: "from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900",
  },
  {
    id: 3,
    title: "Reformas e Ampliações",
    description: "Transforme seus espaços com qualidade e precisão.",
    icon: "🔨",
    color: "from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900",
  },
  {
    id: 4,
    title: "Projetos Customizados",
    description: "Soluções sob medida para seus requisitos específicos.",
    icon: "✏️",
    color: "from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900",
  },
  {
    id: 5,
    title: "Consultoria Técnica",
    description: "Orientação especializada em todas as fases do projeto.",
    icon: "📋",
    color: "from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
  },
  {
    id: 6,
    title: "Gestão de Obras",
    description: "Acompanhamento profissional do início ao fim.",
    icon: "📊",
    color: "from-rose-50 to-rose-100 dark:from-rose-950 dark:to-rose-900",
  },
]

export default function Services() {
  return (
    <section id="servicos" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Nossos Serviços</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas para todos os seus projetos de construção
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              {/* Content */}
              <div className="relative p-8 space-y-4">
                <div className="text-4xl">{service.icon}</div>
                <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
                <div className="pt-4">
                  <button className="text-accent hover:text-accent/80 font-medium text-sm transition-colors">
                    Saber mais →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
