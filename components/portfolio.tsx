import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    category: "Apps",
    name: "Informed",
    description: "Enterprise communication platform",
    tags: ["Mobile", "Web App", "AI"],
  },
  {
    category: "Apps",
    name: "OGCI",
    description: "Oil & gas industry platform",
    tags: ["Enterprise", "Complex Software"],
  },
  {
    category: "Apps",
    name: "CIL",
    description: "Construction industry logistics",
    tags: ["Mobile", "Web"],
  },
  {
    category: "Websites",
    name: "DSL",
    description: "Digital services landing page",
    tags: ["Website", "Design"],
  },
  {
    category: "Websites",
    name: "Hagenauer",
    description: "Corporate website",
    tags: ["Website", "Branding"],
  },
  {
    category: "Websites",
    name: "Vince Portfolio",
    description: "Personal portfolio website",
    tags: ["Website", "UX/UI"],
  },
  {
    category: "Websites",
    name: "Companion & Co",
    description: "E-commerce platform",
    tags: ["Website", "E-commerce"],
  },
  {
    category: "Websites",
    name: "MCS",
    description: "Management consulting services",
    tags: ["Website", "Marketing"],
  },
]

export function Portfolio() {
  return (
    <section id="work" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance leading-tight font-mono">
            It's hard to forget when it's made by{" "}
            <span className="text-primary relative inline-block">
              lizardprojects
              <span className="absolute -bottom-2 left-0 right-0 h-1 bg-primary/50 rounded-full"></span>
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_14px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                    {project.name.charAt(0)}
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
