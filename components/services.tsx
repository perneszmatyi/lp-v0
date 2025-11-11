import { Bot, Code, Layout, Palette, Gauge } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI Development",
  },
  {
    icon: Code,
    title: "Web Development",
  },
  {
    icon: Layout,
    title: "UX Design",
  },
  {
    icon: Palette,
    title: "UI & Branding",
  },
  {
    icon: Gauge,
    title: "Optimization",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight font-mono">
            Our <span className="text-primary">Services</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer overflow-hidden"
            >
              {/* Animated background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative space-y-6 flex flex-col items-center text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/50">
                  <service.icon className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold font-mono group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
