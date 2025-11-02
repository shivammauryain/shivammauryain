import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Code2, Brain, Rocket, CheckCircle2 } from "lucide-react";
import { trackResumeDownload } from "@/lib/analytics";

export const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Complete web solutions using React, Node.js, and MongoDB. From design to deployment.",
      color: "from-primary to-secondary"
    },
    {
      icon: Brain,
      title: "AI Integration",
      description: "Smart automation and AI-powered features using OpenAI and modern ML technologies.",
      color: "from-secondary to-accent"
    },
    {
      icon: Rocket,
      title: "Fast Delivery",
      description: "Agile development with regular updates. Average project timeline: 3-6 weeks.",
      color: "from-accent to-primary"
    }
  ];

  return (
    <section id="about" className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 animate-fade-in">
            <span className="inline-block px-5 py-2.5 rounded-full glass border border-primary/30 text-base font-semibold mb-6 text-primary backdrop-blur-xl">
              About Me
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight">
              Why Work With Me
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mb-8" />
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <Card className="p-10 glass border-border/50 hover:border-primary/30 transition-all duration-300 animate-fade-in mb-8">
              <div className="space-y-6 text-center">
                <p className="text-xl text-muted-foreground leading-relaxed">
                  I am an <span className="text-primary font-semibold">independent developer</span> based in India, helping startups and agencies build production-ready web applications.
                </p>
                
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Specializing in <span className="text-secondary font-semibold">AI-powered solutions</span> and modern web technologies, I have delivered projects for healthcare, education, and SaaS companies across India.
                </p>

                <div className="flex items-center justify-center gap-8 pt-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold gradient-text mb-1">6+</div>
                    <div className="text-sm text-muted-foreground">Projects Delivered</div>
                  </div>
                  <div className="w-px h-12 bg-border" />
                  <div className="text-center">
                    <div className="text-4xl font-bold gradient-text mb-1">100%</div>
                    <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                  </div>
                  <div className="w-px h-12 bg-border" />
                  <div className="text-center">
                    <div className="text-4xl font-bold gradient-text mb-1">2+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </div>
            </Card>

            <div className="text-center animate-fade-in">
              <Button 
                size="lg" 
                className="group relative bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold px-12 py-7 text-lg shadow-lg hover:shadow-primary/50 transition-all duration-300"
                asChild
              >
                <a 
                  href="#contact"
                  aria-label="Get a free project quote"
                  onClick={() => trackResumeDownload()}
                  className="flex items-center gap-3"
                >
                  <span>Get Free Project Quote</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                Response within 24 hours No commitment required
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="group relative p-8 glass border-border/50 hover:border-primary/50 transition-all duration-500 overflow-hidden hover-lift text-center"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-all duration-300 shadow-lg mx-auto`}>
                    <item.icon className="text-white" size={28} strokeWidth={2.5} />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="text-primary" size={20} />
              <span className="text-sm">Trusted by healthcare, education, and SaaS companies across India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
