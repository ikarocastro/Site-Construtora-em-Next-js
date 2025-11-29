const projects = [
  {
    id: 1,
    title: "Residência Moderna",
    category: "Residencial",
    image: "/casa-moderna-arquitetura-contempor-nea.jpg",
  },
  {
    id: 2,
    title: "Edifício Comercial",
    category: "Comercial",
    image: "/edif-cio-comercial-moderno-vidro.jpg",
  },
  {
    id: 3,
    title: "Reforma Residencial",
    category: "Reforma",
    image: "/reforma-casa-interior-moderno.jpg",
  },
  {
    id: 4,
    title: "Escritório Premium",
    category: "Comercial",
    image: "/escrit-rio-premium-design-moderno.jpg",
  },
  {
    id: 5,
    title: "Condomínio Residencial",
    category: "Residencial",
    image: "/condom-nio-residencial-verde-sustent-vel.jpg",
  },
  {
    id: 6,
    title: "Centro Comercial",
    category: "Comercial",
    image: "/centro-comercial-shopping-moderno.jpg",
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Nossos Projetos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça alguns dos nossos trabalhos realizados
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
