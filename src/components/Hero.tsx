import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.png";
import { useEffect, useState } from "react";

export const Hero = () => {
  const titles = [
    "Freelance Developer",
    "Technical Consultant",
    "AI Solution Architect",
  ];
  const [currentTitle, setCurrentTitle] = useState(0);
  const [typed, setTyped] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let typingTimeout: NodeJS.Timeout;
    const fullText = titles[currentTitle];
    if (!isDeleting && typed.length < fullText.length) {
      typingTimeout = setTimeout(() => {
        setTyped(fullText.slice(0, typed.length + 1));
      }, 80);
    } else if (isDeleting && typed.length > 0) {
      typingTimeout = setTimeout(() => {
        setTyped(fullText.slice(0, typed.length - 1));
      }, 40);
    } else if (!isDeleting && typed.length === fullText.length) {
      typingTimeout = setTimeout(() => setIsDeleting(true), 1200);
    } else if (isDeleting && typed.length === 0) {
      setIsDeleting(false);
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }
    return () => clearTimeout(typingTimeout);
  }, [typed, isDeleting, currentTitle, titles]);

  return (
    <section id="home" className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden">
      {/* Modern Mesh Gradient Background */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      
      {/* Animated Gradient Orbs - Modern Blur Effect */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: "1s", animationDuration: "4s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] animate-float" style={{ animationDelay: "2s", animationDuration: "5s" }} />

      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center max-w-5xl mx-auto">
          {/* Profile Photo with Modern Glass Effect */}
          <div className="mb-10 flex justify-center animate-fade-in">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-full opacity-75 group-hover:opacity-100 blur-lg transition duration-500 group-hover:duration-200 animate-pulse" />
              <img 
                src={profilePhoto} 
                alt="Shivam Maurya - Freelance Developer professional headshot"
                className="relative w-36 h-36 md:w-44 md:h-44 rounded-full border-2 border-primary/50 shadow-2xl object-cover ring-4 ring-background/50"
                loading="eager"
              />
            </div>
          </div>

          {/* Status Badge */}
          <div className="mb-6 flex justify-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-sm font-medium backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-primary">Available for Freelance & Contract Work</span>
            </span>
          </div>

          {/* Name with Modern Gradient */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in tracking-tight" style={{ animationDelay: "0.2s" }}>
            <span className="gradient-text">
              Shivam Maurya
            </span>
          </h1>

          {/* Typewriter Title with Enhanced Styling */}
          <h2 className="text-3xl md:text-5xl font-bold mb-8 min-h-[3rem] flex items-center justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <span className="text-foreground/90 font-extrabold">
              {typed}
            </span>
            <span className="ml-2 w-1 h-10 md:h-12 bg-primary animate-pulse rounded-sm" />
          </h2>

          {/* Subtitle with Better Typography */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in font-light" style={{ animationDelay: "0.4s" }}>
            I help Indian businesses build <span className="text-primary font-semibold">AI-powered web applications</span> with <span className="text-primary font-semibold">React</span>, <span className="text-primary font-semibold">Node.js</span>, and <span className="text-secondary font-semibold">modern AI/ML technologies</span>. 
            From MVPs to enterprise solutions, delivering scalable products that serve the Indian market.
          </p>

          {/* Modern CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Button 
              size="lg" 
              className="group relative bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold px-10 py-6 text-lg shadow-lg hover:shadow-primary/50 transition-all duration-300 overflow-hidden"
              asChild
            >
              <a href="#contact" className="relative z-10">
                <span className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  Start a Project
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="group glass border-2 border-primary/50 hover:border-primary text-foreground hover:bg-primary/10 font-semibold px-10 py-6 text-lg backdrop-blur-xl transition-all duration-300"
              asChild
            >
              <a href="#portfolio" className="flex items-center gap-2">
                View Portfolio
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>6+ Projects Delivered</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>100% Client Satisfaction</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>2+ Years Experience</span>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 group"
        aria-label="Scroll down to About section"
      >
        <div className="flex flex-col items-center gap-2 text-primary/70 hover:text-primary transition-colors">
          <span className="text-xs uppercase tracking-wider font-medium">Scroll</span>
          <div className="w-6 h-10 border-2 border-current rounded-full p-1 animate-bounce">
            <div className="w-1 h-3 bg-current rounded-full mx-auto animate-pulse" />
          </div>
        </div>
      </a>
    </section>
  );
};
