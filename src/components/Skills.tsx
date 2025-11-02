import { Card } from "@/components/ui/card";
import { Code, Server, Cloud, Wrench } from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Frontend",
      color: "from-primary to-accent",
      skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      icon: Server,
      title: "Backend",
      color: "from-secondary to-primary",
      skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "NoSQL"]
    },
    {
      icon: Cloud,
      title: "AI & Cloud",
      color: "from-accent to-secondary",
      skills: ["OpenAI", "Vertex AI", "LLMs", "AWS", "Prompt Engineering"]
    },
    {
      icon: Wrench,
      title: "Tools & DevOps",
      color: "from-primary to-secondary",
      skills: ["Git", "GitHub", "Postman", "CI/CD", "Data Structures"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable, and intelligent web applications
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={index}
                className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color} group-hover:scale-110 transition-transform`}>
                    <category.icon className="text-background" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 bg-background/50 border border-border rounded-full text-sm font-medium hover:border-primary hover:text-primary transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
