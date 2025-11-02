import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Send } from "lucide-react";
import { Instagram } from "lucide-react";
import { trackContactClick, trackSocialClick } from "@/lib/analytics";

export const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shivammaurya011@gmail.com",
      href: "mailto:shivammaurya011@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 888******",
      href: "tel:+918888888888"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "New Delhi, India",
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: "https://linkedin.com/in/shivammauryaai",
      color: "hover:text-[#0077B5]"
    },
    {
      icon: Github,
      name: "GitHub",
      href: "https://github.com/shivammauryaai",
      color: "hover:text-foreground"
    },
    {
      icon: Twitter,
      name: "Twitter",
      href: "https://twitter.com/shivammauryaai",
      color: "hover:text-[#1DA1F2]"
    },
    {
      icon: Instagram,
      name: "Instagram",
      href: "https://instagram.com/shivammauryaai",
      color: "hover:text-[#E1306C]"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Let's Build Something Amazing
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="text-muted-foreground mt-4 text-lg max-w-2xl mx-auto">
              Ready to start your project? I'm available for freelance work, consulting, and long-term contracts. Based in New Delhi, serving clients across India. Get a free consultation and detailed project quote within 24 hours.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <Card 
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
                  <info.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold mb-2 text-foreground">{info.label}</h3>
                {info.href ? (
                  <a 
                    href={info.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-muted-foreground text-sm">{info.value}</p>
                )}
              </Card>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-background font-semibold group"
              asChild
            >
              <a 
                href="mailto:shivammaurya011@gmail.com?subject=Project Inquiry - Let's Work Together"
                onClick={() => trackContactClick('email')}
                aria-label="Send email to Shivam Maurya for project inquiry"
              >
                <Send className="mr-2 group-hover:translate-x-1 transition-transform" size={20} />
                Get Free Consultation
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary/10 hover:text-primary font-semibold group"
              asChild
            >
              <a 
                href="https://linkedin.com/in/shivammauryaai" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => trackSocialClick('linkedin')}
                aria-label="Connect with Shivam Maurya on LinkedIn"
                className="flex items-center group-hover:text-primary"
              >
                <Linkedin className="mr-2" size={20} />
                <span className="transition-colors group-hover:text-primary">Schedule a Call</span>
              </a>
            </Button>
          </div>

          {/* Availability Badge */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-green-600 dark:text-green-400 font-medium">Available for new projects</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 animate-fade-in">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSocialClick(social.name.toLowerCase())}
                className={`p-4 rounded-full bg-card border border-border hover:border-primary/50 transition-all ${social.color} hover:scale-110 transform duration-200`}
                aria-label={`Visit Shivam Maurya's ${social.name} profile`}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
