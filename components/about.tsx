import { Code2, Sparkles, Layers, Zap, Cpu, Palette } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance font-mono">
              What We Do
            </h2>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-6 max-w-2xl mx-auto">
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Code2 className="h-8 w-8 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  Code
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  AI
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Layers className="h-8 w-8 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  Design
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  Speed
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Cpu className="h-8 w-8 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  Tech
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Palette className="h-8 w-8 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground font-medium">
                  Brand
                </span>
              </div>
            </div>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            We&apos;re a creative studio building websites, enterprise-grade
            software, mobile apps, and AI solutions, backed by design and
            marketing that makes them succeed.
          </p>
        </div>
      </div>
    </section>
  );
}
