import { Button } from "@/components/ui/button";
import { Calendar, MessageSquare, Sparkles } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main CTA Card */}
          <div className="relative glass border-2 border-primary/30 rounded-3xl p-12 md:p-16 text-center overflow-hidden group">
            {/* Shimmer Effect */}
            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary mb-6 animate-fade-in shadow-lg">
                <Sparkles className="text-white" size={32} strokeWidth={2.5} />
              </div>

              {/* Heading */}
              <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <span className="gradient-text">Ready to Start</span>
                <br />
                <span className="text-foreground">Your Next Project?</span>
              </h2>

              {/* Description */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed font-light animate-fade-in" style={{ animationDelay: "0.2s" }}>
                Let's discuss your project requirements and turn your ideas into reality. 
                <span className="text-primary font-semibold"> Free consultation</span> • 
                <span className="text-primary font-semibold"> Quick response</span> • 
                <span className="text-primary font-semibold"> No obligations</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <Button 
                  size="lg" 
                  className="group relative bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold px-10 py-7 text-lg shadow-lg hover:shadow-primary/50 transition-all duration-300 overflow-hidden"
                  asChild
                >
                  <a href="#contact" className="relative z-10 flex items-center gap-3">
                    <Calendar size={20} />
                    <span>Schedule Free Consultation</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="group glass border-2 border-primary/50 hover:border-primary text-foreground hover:bg-primary/10 font-semibold px-10 py-7 text-lg backdrop-blur-xl transition-all duration-300"
                  asChild
                >
                  <a href="#portfolio" className="flex items-center gap-3">
                    <MessageSquare size={20} />
                    <span>View My Work First</span>
                  </a>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm animate-fade-in" style={{ animationDelay: "0.4s" }}>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Response within 24 hours</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>6+ successful projects</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>100% client satisfaction</span>
                </div>
              </div>
            </div>

            {/* Bottom Gradient Border */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
          </div>

          {/* Additional Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="text-center p-6 glass rounded-xl border border-border/50 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <div className="text-4xl font-bold gradient-text mb-2">3-6 weeks</div>
              <p className="text-sm text-muted-foreground">Average delivery time</p>
            </div>
            <div className="text-center p-6 glass rounded-xl border border-border/50 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <div className="text-4xl font-bold gradient-text mb-2">₹50k-₹5L</div>
              <p className="text-sm text-muted-foreground">Flexible pricing range</p>
            </div>
            <div className="text-center p-6 glass rounded-xl border border-border/50 animate-fade-in" style={{ animationDelay: "0.7s" }}>
              <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
              <p className="text-sm text-muted-foreground">Support availability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
