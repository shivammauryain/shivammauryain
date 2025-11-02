import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Sparkles, Zap, Package, Check } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Full-Stack Web Development",
      description: "Custom web applications built with modern technologies",
      color: "from-primary to-accent",
      features: [
        "React.js & Next.js frontends",
        "Node.js & Express backends",
        "MongoDB & PostgreSQL databases",
        "RESTful & GraphQL APIs",
        "Responsive & mobile-first design",
        "Deployment & DevOps setup"
      ],
      pricing: "Custom Quote"
    },
    {
      icon: Sparkles,
      title: "AI Integration & Automation",
      description: "Intelligent features powered by cutting-edge AI",
      color: "from-secondary to-primary",
      features: [
        "OpenAI GPT integration",
        "Custom chatbot development",
        "LLM-powered features",
        "Automated workflows",
        "Data processing & analysis",
        "AI model fine-tuning"
      ],
      pricing: "Custom Quote"
    },
    {
      icon: Zap,
      title: "MVP Development",
      description: "Launch your startup idea in 2-4 weeks",
      color: "from-accent to-secondary",
      features: [
        "Rapid prototyping",
        "Core feature development",
        "User authentication",
        "Payment integration",
        "Cloud deployment",
        "2 weeks post-launch support"
      ],
      pricing: "Custom Quote"
    },
    {
      icon: Package,
      title: "Technical Consulting",
      description: "Expert guidance for your development projects",
      color: "from-primary to-secondary",
      features: [
        "Architecture & design review",
        "Code review & optimization",
        "Tech stack recommendations",
        "Performance auditing",
        "Team mentoring",
        "Project planning & estimates"
      ],
      pricing: "Custom Quote"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20 animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full glass border border-primary/30 text-sm font-medium mb-4 text-primary">
              What I Offer
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Services & Solutions
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mb-6" />
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Professional web development services for Indian startups, agencies, and businesses - from consultation to deployment
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index}
                className="group relative p-8 glass hover-lift border-border/50 hover:border-primary/50 transition-all duration-500 overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Animated Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-all duration-500 blur-xl`} />
                
                {/* Shimmer Effect on Hover */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icon & Title */}
                  <div className="flex items-start gap-5 mb-6">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${service.color} shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
                      <service.icon className="text-background" size={32} strokeWidth={2.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-4 mb-8 mt-8">
                    {service.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex} 
                        className="flex items-start gap-3 text-muted-foreground group/item hover:text-foreground transition-colors"
                        style={{ animationDelay: `${(index * 0.1) + (featureIndex * 0.05)}s` }}
                      >
                        <div className="mt-0.5 p-1 rounded-full bg-primary/10 group-hover/item:bg-primary/20 transition-colors">
                          <Check className="text-primary flex-shrink-0" size={16} strokeWidth={3} />
                        </div>
                        <span className="text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing & CTA */}
                  <div className="pt-8 border-t border-border/50 group-hover:border-primary/30 transition-colors duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                        <span className="text-2xl font-bold gradient-text">
                          {service.pricing}
                        </span>
                      </div>
                      <Button 
                        size="lg"
                        className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold shadow-lg group-hover:shadow-primary/50 transition-all duration-300"
                        asChild
                      >
                        <a href="#contact" className="flex items-center gap-2">
                          Get Quote
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="text-center mt-12 p-6 bg-primary/5 rounded-lg border border-primary/20">
            <p className="text-muted-foreground">
              💡 Need a custom solution? <a href="#contact" className="text-primary font-semibold hover:underline">Let's discuss your project</a> and I'll provide a detailed quote tailored to your requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
