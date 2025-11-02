import { Heart, Code } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-3">
                Shivam Maurya
              </h3>
              <p className="text-muted-foreground text-sm">
                Freelance Developer & Technical Consultant specializing in Full-Stack Development and AI Integration
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
                <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-3">Get In Touch</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="mailto:shivammaurya011@gmail.com" className="hover:text-primary transition-colors">
                    shivammaurya011@gmail.com
                  </a>
                </li>
                <li>New Delhi, India</li>
                <li className="flex items-center gap-2 mt-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-green-600 dark:text-green-400">Available for freelance</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-6 border-t border-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Shivam Maurya. All rights reserved.
              </p>
              <p className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
                Crafted with <Heart className="text-primary fill-primary" size={14} /> and <Code className="text-secondary" size={14} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
