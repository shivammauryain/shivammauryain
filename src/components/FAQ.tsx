import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FAQ = () => {
  const faqs = [
    {
      question: "What is your typical project timeline?",
      answer: "Most projects take 3-6 weeks from start to launch, depending on complexity. MVPs can be delivered in 2-3 weeks, while enterprise solutions may take 6-8 weeks. I provide detailed timeline estimates during our initial consultation."
    },
    {
      question: "How much do your services cost?",
      answer: "Project costs range from ₹50,000 to ₹5,00,000+ depending on scope, features, and complexity. Simple landing pages start at ₹50k, full-stack web apps from ₹1.5L, and AI-integrated solutions from ₹2L. I offer flexible payment plans and provide detailed quotes after understanding your requirements."
    },
    {
      question: "What technologies do you work with?",
      answer: "I specialize in the MERN stack (MongoDB, Express, React, Node.js) and modern technologies including Next.js, TypeScript, PostgreSQL, AWS, and AI/ML integration with OpenAI APIs. I also work with payment gateways (Razorpay, Stripe), authentication systems, and cloud deployment platforms."
    },
    {
      question: "Do you provide post-launch support?",
      answer: "Yes! Every project includes 2 weeks of free post-launch support for bug fixes and minor adjustments. I also offer monthly maintenance packages (₹10k-₹30k/month) for ongoing support, updates, feature additions, and technical assistance."
    },
    {
      question: "Can you work with my existing codebase?",
      answer: "Absolutely! I can take over existing projects, fix bugs, add new features, optimize performance, or modernize outdated code. I'll first conduct a code review to understand the architecture and provide recommendations for improvements."
    },
    {
      question: "Do you work with Indian payment systems?",
      answer: "Yes, I have extensive experience integrating Indian payment gateways like Razorpay, Paytm, and Phonepe. I also handle GST compliance, invoicing systems, and UPI integration for seamless transactions in the Indian market."
    },
    {
      question: "What is your communication and update frequency?",
      answer: "I believe in transparent communication. You'll receive weekly progress updates via email/WhatsApp, access to a staging environment to track development, and we can schedule calls as needed. I'm available during IST business hours (10 AM - 7 PM) and respond to messages within 24 hours."
    },
    {
      question: "Can you help with deployment and hosting?",
      answer: "Yes! I handle complete deployment on platforms like AWS, Vercel, Netlify, or DigitalOcean. This includes domain setup, SSL certificates, CI/CD pipelines, database hosting, and performance optimization. I'll also train you on how to manage your hosting if needed."
    },
    {
      question: "Do you sign NDAs and contracts?",
      answer: "Yes, I'm happy to sign NDAs and work contracts to protect your intellectual property. I use standard freelance contracts that outline scope, timeline, payment terms, and deliverables. Your project confidentiality is important to me."
    },
    {
      question: "What if I'm not satisfied with the final product?",
      answer: "I offer unlimited revisions during the development phase to ensure you're happy with the result. My goal is 100% client satisfaction. I follow an iterative process with regular demos and feedback sessions, so you're involved throughout and there are no surprises at the end."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20 animate-fade-in">
            <span className="inline-block px-5 py-2.5 rounded-full glass border border-primary/30 text-base font-semibold mb-6 text-primary backdrop-blur-xl">
              Got Questions?
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight">
              Frequently Asked Questions
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mb-8" />
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
              Find answers to common questions about my services, pricing, and process
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="glass border border-border/50 rounded-xl px-6 hover:border-primary/50 transition-all duration-300 data-[state=open]:border-primary/50 data-[state=open]:shadow-lg data-[state=open]:shadow-primary/10"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6 text-base md:text-lg font-semibold hover:text-primary transition-colors">
                    <span className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary mt-1">
                        {index + 1}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6 pl-9 text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Still Have Questions CTA */}
          <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="inline-block p-8 glass rounded-2xl border border-primary/30">
              <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3 text-foreground">Still have questions?</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                I'm here to help! Schedule a free consultation call or send me a message.
              </p>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold px-8"
                asChild
              >
                <a href="#contact" className="flex items-center gap-2">
                  Contact Me
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
