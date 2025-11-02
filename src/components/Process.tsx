import { Card } from "@/components/ui/card";
import { Lightbulb, Pencil, Code2, Rocket, HeadphonesIcon } from "lucide-react";

export const Process = () => {
  const steps = [
    {
      icon: Lightbulb,
      number: "01",
      title: "Discovery & Planning",
      description: "We discuss your goals, target audience, and project requirements. I analyze your needs and create a detailed project roadmap.",
      duration: "1-2 days",
      color: "from-primary to-secondary",
      features: ["Requirement gathering", "Project scope definition", "Timeline planning"]
    },
    {
      icon: Pencil,
      number: "02",
      title: "Design & Architecture",
      description: "I create wireframes, design mockups, and plan the technical architecture. You review and approve the design direction.",
      duration: "3-5 days",
      color: "from-secondary to-accent",
      features: ["UI/UX design", "Database schema", "API planning"]
    },
    {
      icon: Code2,
      number: "03",
      title: "Development",
      description: "Clean, efficient code following best practices. Regular updates and demos to keep you in the loop throughout development.",
      duration: "2-4 weeks",
      color: "from-accent to-primary",
      features: ["Frontend & backend coding", "Regular progress updates", "Code reviews"]
    },
    {
      icon: Rocket,
      number: "04",
      title: "Testing & Deployment",
      description: "Thorough testing across devices and browsers. Smooth deployment to production with zero downtime and performance optimization.",
      duration: "2-3 days",
      color: "from-primary to-accent",
      features: ["Quality assurance", "Performance testing", "Cloud deployment"]
    },
    {
      icon: HeadphonesIcon,
      number: "05",
      title: "Support & Maintenance",
      description: "Post-launch support to ensure everything runs smoothly. Bug fixes, updates, and ongoing maintenance as needed.",
      duration: "Ongoing",
      color: "from-secondary to-primary",
      features: ["Bug fixes", "Feature updates", "Technical support"]
    }
  ];

  return (
    <section id="process" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20 animate-fade-in">
            <span className="inline-block px-5 py-2.5 rounded-full glass border border-primary/30 text-base font-semibold mb-6 text-primary backdrop-blur-xl">
              How I Work
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight">
              My Development Process
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mb-8" />
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
              A proven 5-step process to take your project from idea to launch with transparency and excellence
            </p>
          </div>

          {/* Process Steps */}
          <div className="relative">
            {/* Connecting Line - Desktop Only */}
            <div className="hidden lg:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-20" 
                 style={{ top: '80px' }} 
            />

            {/* Steps Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <Card
                  key={index}
                  className="group relative p-6 glass border-border/50 hover:border-primary/50 transition-all duration-500 animate-fade-in hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-background to-muted border-2 border-primary/20 flex items-center justify-center font-black text-2xl text-primary/30 group-hover:text-primary group-hover:scale-110 transition-all duration-300 shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <step.icon className="text-white" size={28} strokeWidth={2.5} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  
                  <div className="inline-flex items-center gap-2 mb-3 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {step.duration}
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {step.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <svg className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Accent Line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </Card>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <p className="text-lg text-muted-foreground mb-6">
              <span className="font-semibold text-foreground">Average project timeline:</span> 3-6 weeks from kickoff to launch
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <span className="text-muted-foreground">Transparent Communication</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary animate-pulse" style={{ animationDelay: "0.3s" }} />
                <span className="text-muted-foreground">Regular Updates</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.6s" }} />
                <span className="text-muted-foreground">Quality Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
