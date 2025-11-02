import { Card } from "@/components/ui/card";
import { Briefcase, Calendar } from "lucide-react";

export const Experience = () => {
  const experiences = [
    {
      company: "PremacAI",
      role: "Software Engineer",
      period: "Nov 2024 – Present",
      achievements: [
        "Spearheaded development of AI-driven web applications using React and Node.js",
        "Integrated machine learning models to enhance user personalization",
        "Collaborated with cross-functional teams to deliver projects on time",
        "Implemented CI/CD pipelines to streamline deployment processes"
      ],
      color: "from-secondary to-accent"
    },
    {
      company: "PepsalesAI",
      role: "Software Engineer",
      period: "Jun 2024 – Oct 2024",
      achievements: [
        "Developed interactive dashboards and reusable UI components",
        "Achieved 30% improvement in UX efficiency",
        "Implemented secure JWT authentication with role-based access control",
        "Optimized API performance for seamless user experience"
      ],
      color: "from-primary to-accent"
    },
    {
      company: "Edureka",
      role: "Full Stack Developer",
      period: "Dec 2023 – May 2024",
      achievements: [
        "Built end-to-end MERN applications for learning modules",
        "Maintained 99% uptime for production systems",
        "Optimized MongoDB queries for improved performance",
        "Led deployment pipeline and version management"
      ],
      color: "from-secondary to-primary"
    }
  ];

  const education = [
    {
      institution: "LPU University, Punjab",
      degree: "Master of Computer Applications (MCA)",
      period: "Aug 2020 – Jun 2022",
      highlights: ["Computer Science", "Software Engineering", "AI/ML Basics"]
    },
    {
      institution: "BBD University, Uttar Pradesh",
      degree: "Bachelor of Computer Applications (BCA)",
      period: "Aug 2017 – May 2020",
      highlights: ["Information Technology", "Web Development", "Database Management"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Experience & Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>

          {/* Experience Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Briefcase className="text-primary" size={28} />
              Professional Experience
            </h3>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <Card 
                  key={index}
                  className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group animate-fade-in relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                      <div>
                        <h4 className="text-2xl font-bold group-hover:text-primary transition-colors mb-2">
                          {exp.role}
                        </h4>
                        <p className="text-xl text-muted-foreground font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground mt-2 md:mt-0">
                        <Calendar size={18} />
                        <span className="font-medium">{exp.period}</span>
                      </div>
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-3 text-muted-foreground">
                          <span className="text-primary mt-1.5">▹</span>
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Calendar className="text-primary" size={28} />
              Education & Certifications
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {education.map((edu, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {edu.institution}
                  </h4>
                  <p className="text-muted-foreground font-medium mb-3">
                    {edu.degree}
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    {edu.period}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight, hIndex) => (
                      <span
                        key={hIndex}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-md text-xs font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
