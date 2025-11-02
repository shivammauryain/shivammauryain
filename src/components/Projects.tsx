import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { trackProjectClick } from "@/lib/analytics";

export const Projects = () => {
  const projects = [
    {
      title: "DoctorsHub Healthcare Platform",
      subtitle: "Medical Practice Management System",
      description: "Developed a comprehensive healthcare platform connecting doctors and patients with appointment scheduling, patient records management, prescription handling, and telemedicine integration. Serving 1000+ active medical professionals.",
      tags: ["React.js", "Node.js", "MongoDB", "Payment Gateway", "AWS"],
      link: "https://mydoctorshub.com",
      client: "MyDoctorsHub",
      deliverables: "Full-stack development, Healthcare CRM, Appointment system, Payment integration",
      status: "Live Production",
      color: "from-primary to-accent"
    },
    {
      title: "ESS Institute LMS Platform",
      subtitle: "Learning Management System",
      description: "Managing and developing a comprehensive LMS platform for ESS Institute with course management, student tracking, online assessments, video lectures, and progress analytics. Handling 5000+ students with seamless performance.",
      tags: ["React.js", "Node.js", "MongoDB", "Video Streaming", "Analytics"],
      link: "https://essinstitute.in",
      client: "ESS Institute (via DigiBrandBox)",
      deliverables: "LMS development, Content management, Student portal, Analytics dashboard",
      status: "Live Production",
      color: "from-secondary to-primary"
    },
    {
      title: "DigiBrandBox Projects",
      subtitle: "Agency Web Solutions",
      description: "Working as a technical developer for DigiBrandBox agency, delivering custom web applications and digital solutions for multiple Indian clients. Handling full-stack development, deployment, and maintenance.",
      tags: ["React.js", "Node.js", "WordPress", "SEO", "AWS"],
      link: "https://digibrandbox.com",
      client: "DigiBrandBox Agency",
      deliverables: "Full-stack development, Client projects, Technical consulting",
      status: "Ongoing Partnership",
      color: "from-accent to-secondary"
    },
    {
      title: "PepsalesAI Platform",
      subtitle: "Enterprise SaaS Dashboard",
      description: "Created interactive analytics dashboards with real-time data visualization, role-based access control, and automated reporting for sales teams. Achieved 30% improvement in user workflow efficiency.",
      tags: ["React.js", "Node.js", "JWT", "Charts.js", "REST APIs"],
      link: "https://www.pepsales.ai",
      client: "PepsalesAI",
      deliverables: "Dashboard development, Authentication system, API optimization",
      status: "Enterprise Client",
      color: "from-primary to-secondary"
    },
    {
      title: "ResultGuru Exam Portal",
      subtitle: "High-Traffic Public Service Platform",
      description: "Developed a real-time government job alert and exam results platform serving 50,000+ daily users across India. Optimized for performance with intelligent caching, SEO, and regional language support.",
      tags: ["React.js", "Node.js", "MongoDB", "Redis", "SEO"],
      link: "https://www.resultguru.co.in",
      client: "ResultGuru",
      deliverables: "MERN stack, Performance optimization, SEO implementation, Multi-language support",
      status: "Live Production",
      color: "from-secondary to-accent"
    },
    {
      title: "PremacAI Recruitment Platform",
      subtitle: "AI-Powered Hiring Solution",
      description: "Built an AI-driven hiring platform connecting Indian companies with talent. Features include intelligent resume screening with LLMs, automated candidate matching, and collaborative hiring workflows.",
      tags: ["React.js", "Node.js", "MongoDB", "OpenAI", "AWS"],
      link: "https://www.premacai.com",
      client: "PremacAI",
      deliverables: "Full-stack development, AI integration, Cloud deployment",
      status: "Live Production",
      color: "from-primary to-accent"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20 animate-fade-in">
            <span className="inline-block px-5 py-2.5 rounded-full glass border border-primary/30 text-base font-semibold mb-6 text-primary backdrop-blur-xl">
              Recent Work
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight">
              Client Portfolio
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mb-8" />
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light">
              Real-world projects delivered for Indian startups, agencies, and enterprises - healthcare, education, SaaS, and more
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="group relative bg-card border-l-4 border-transparent hover:border-l-primary transition-all duration-500 overflow-hidden animate-fade-in shadow-lg hover:shadow-2xl"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  borderLeftColor: index % 3 === 0 ? 'hsl(var(--primary))' : index % 3 === 1 ? 'hsl(var(--secondary))' : 'hsl(var(--accent))'
                }}
              >
                {/* Project Visual Header - Color Gradient Banner */}
                <div className={`h-32 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')]" />
                  
                  {/* Floating Status Badge */}
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-background text-foreground border border-border/50 font-bold px-3 py-1.5 text-xs shadow-xl">
                      {project.status}
                    </Badge>
                  </div>

                  {/* Project Number Watermark */}
                  <div className="absolute bottom-2 left-3 text-6xl font-black text-white/20">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Client Badge */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{project.client.charAt(0)}</span>
                    </div>
                    <span className="text-xs text-muted-foreground font-medium">{project.client}</span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold mb-1 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-medium mb-3">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 4).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-primary/5 text-primary rounded text-xs font-medium border border-primary/10"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs font-medium">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-4" />

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {project.link && (
                      <Button 
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-medium h-9 group/btn"
                        asChild
                      >
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          onClick={() => trackProjectClick(project.title)}
                          aria-label={`View ${project.title} live project`}
                        >
                          <ExternalLink size={14} className="mr-1.5 group-hover/btn:rotate-12 transition-transform" />
                          View Live
                        </a>
                      </Button>
                    )}
                    <Button 
                      size="sm"
                      variant="outline"
                      className="border-border hover:border-primary hover:bg-primary/5 h-9"
                      asChild
                    >
                      <a href="#contact" aria-label="Discuss similar project" className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary via-secondary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
