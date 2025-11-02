import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.png";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Process", href: "#process" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQ", href: "#faq" }
];

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleSectionScroll = () => {
      const sectionOffsets = navItems.map(item => {
        const id = item.href.replace("#", "");
        const el = document.getElementById(id);
        return {
          name: id,
          offset: el ? el.getBoundingClientRect().top + window.scrollY : 0
        };
      });
      const scrollY = window.scrollY + 80; // offset for navbar height
      let current = "home";
      for (let i = sectionOffsets.length - 1; i >= 0; i--) {
        if (scrollY >= sectionOffsets[i].offset) {
          current = sectionOffsets[i].name;
          break;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleSectionScroll, { passive: true });
    handleSectionScroll();
    return () => window.removeEventListener("scroll", handleSectionScroll);
  }, []);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 10) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 p-2 left-1/2 -translate-x-1/2 w-[96%] max-w-6xl z-50 bg-background/80 backdrop-blur-lg shadow-sm border-b border-border rounded-2xl transition-all duration-500 ease-in-out ${isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-8 pointer-events-none"}`}
    >
      <div className="container mx-auto px-2">
        <div className="flex items-center justify-between h-12">
          {/* Desktop: logo+name left, nav center, contact right; Mobile: name centered */}
          <div className="relative w-full flex items-center h-12">
            {/* Mobile & Tablet: Logo left, name center, menu right */}
            <a href="#home" className="z-50 group flex items-center md:hidden">
              <img 
                src={profilePhoto} 
                alt="Shivam Maurya"
                className="w-7 h-7 rounded-full border border-primary/30 object-cover transition-transform group-hover:scale-105"
              />
            </a>
            <span className="absolute left-1/2 -translate-x-1/2 text-base font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent tracking-wide block md:hidden">
              SHIVAM MAURYA
            </span>
            <button
              className="md:hidden text-foreground z-50 relative ml-auto"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            {/* Desktop: logo+name left, nav center, contact right */}
            <div className="hidden md:flex items-center gap-2 z-50">
              <a href="#home">
                <img 
                  src={profilePhoto} 
                  alt="Shivam Maurya"
                  className="w-7 h-7 rounded-full border border-primary/30 object-cover transition-transform group-hover:scale-105"
                />
              </a>
              <span className="text-base font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent tracking-wide md:inline">
                SHIVAM MAURYA
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6 justify-center flex-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`uppercase text-xs tracking-widest px-2 py-1 relative group transition-colors
                    ${activeSection === item.href.replace('#','') ? 'text-primary font-bold' : 'text-foreground/70 hover:text-primary'}
                  `}
                >
                  {item.name}
                  <span className={`absolute left-0 bottom-0 h-0.5 bg-primary transition-all duration-300 ${activeSection === item.href.replace('#','') ? 'w-full' : 'w-0'} group-hover:w-full`} />
                </a>
              ))}
            </div>
            <div className="hidden md:flex">
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-background font-semibold group"
                asChild
              >
                <a href="#contact">Hire Me</a>
              </Button>
            </div>
          </div>

          {/* Desktop Navigation */}

          {/* Mobile Menu Button */}
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden absolute left-0 right-0 top-12 bg-background/95 backdrop-blur-lg shadow transition-all duration-300 ease-in-out border-b border-border ${
            isMobileMenuOpen 
              ? "opacity-100 translate-y-0 visible" 
              : "opacity-0 -translate-y-2 invisible"
          }`}
        >
          <div className="container mx-auto px-2 py-2 flex flex-col items-center">
            {/* Centered Name for Mobile removed, now in navbar above */}
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block py-2 px-3 uppercase text-xs tracking-widest rounded transition-all
                  ${activeSection === item.href.replace('#','') ? 'text-primary font-bold bg-primary/10' : 'text-foreground/70 hover:text-primary hover:bg-primary/5'}
                `}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
