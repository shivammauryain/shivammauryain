import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Amit Sharma",
      role: "Medical Director",
      company: "MyDoctorsHub",
      avatar: "AS",
      rating: 5,
      text: "Shivam built our entire healthcare platform from scratch. The appointment system, patient records, and telemedicine features work flawlessly. We now serve 1000+ doctors efficiently. Outstanding technical skills and dedication!",
      project: "Healthcare Platform",
      color: "from-primary to-accent"
    },
    {
      name: "Rajesh Kumar",
      role: "Director",
      company: "ESS Institute",
      avatar: "RK",
      rating: 5,
      text: "Managing 5000+ students on our LMS requires robust architecture. Shivam handles everything perfectly - from video streaming to analytics. His ongoing support and feature additions keep us ahead of competitors.",
      project: "Learning Management System",
      color: "from-secondary to-primary"
    },
    {
      name: "Priya Mehta",
      role: "Founder & CEO",
      company: "DigiBrandBox",
      avatar: "PM",
      rating: 5,
      text: "Shivam is our go-to developer for complex projects. His full-stack expertise and ability to deliver on tight deadlines make him invaluable. Clients love the quality of work he produces for our agency.",
      project: "Agency Partnership",
      color: "from-accent to-secondary"
    },
    {
      name: "Vikram Singh",
      role: "Product Manager",
      company: "PepsalesAI",
      avatar: "VS",
      rating: 5,
      text: "Working with Shivam was exceptional. He not only built our sales dashboard but optimized our APIs for 30% faster performance. Professional, reliable, and always delivers more than expected.",
      project: "Enterprise Dashboard",
      color: "from-primary to-secondary"
    },
    {
      name: "Anjali Gupta",
      role: "Founder",
      company: "ResultGuru",
      avatar: "AG",
      rating: 5,
      text: "Our portal handles 50,000+ daily users across India without any issues. Shivam's optimization work and SEO implementation increased our organic traffic by 40%. Best investment we made!",
      project: "Exam Results Portal",
      color: "from-secondary to-accent"
    },
    {
      name: "Rohit Patel",
      role: "Co-Founder",
      company: "PremacAI",
      avatar: "RP",
      rating: 5,
      text: "Shivam's expertise in AI integration and web development is rare. He built our recruitment platform with cutting-edge LLM features. More than a developer, he's a technical partner who contributes innovative ideas.",
      project: "AI Hiring Platform",
      color: "from-primary to-accent"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Client Testimonials
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Don't just take my word for it - here's what my clients say about working with me
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group animate-fade-in relative overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  {/* Quote Icon */}
                  <Quote className="text-primary/20 mb-4" size={32} />

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-500 fill-yellow-500" size={16} />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                    "{testimonial.text}"
                  </p>

                  {/* Project */}
                  <div className="mb-4 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full inline-block">
                    {testimonial.project}
                  </div>

                  {/* Client Info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-background font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Want to be my next success story?
            </p>
            <a 
              href="#contact" 
              className="text-primary font-semibold hover:underline text-lg"
            >
              Let's start your project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
