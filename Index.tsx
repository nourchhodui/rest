import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow effect */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(16 85% 65% / 0.12), transparent)' }}
      />
      
      {/* Content */}
      <section className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        {/* Name */}
        <h1 className="font-display text-7xl sm:text-8xl md:text-9xl font-bold tracking-tight text-foreground animate-fade-up">
          Nour
        </h1>
        
        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-muted-foreground font-body font-light tracking-wide animate-fade-up-delay-1">
          Web Developer · Student · Designer
        </p>
        
        {/* CTA Button */}
        <div className="mt-10 animate-fade-up-delay-2">
          <Button variant="hero" size="xl">
            View My Projects
            <ArrowRight className="ml-1 w-5 h-5" />
          </Button>
        </div>
      </section>
      
      {/* Subtle decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </main>
  );
};

export default Index;
