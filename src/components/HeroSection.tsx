import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/data/content';

const HeroSection = () => {
  const { hero } = siteContent;

  return (
    <section id="home" className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
                {hero.title}
              </h1>
              <p className="text-xl md:text-2xl text-primary-light font-medium">
                {hero.subtitle}
              </p>
              <p className="text-lg text-primary-foreground/80 max-w-2xl">
                {hero.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group">
                {hero.primaryCta}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button variant="heroOutline" size="lg" className="group">
                <Play className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                {hero.secondaryCta}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/20">
              {hero.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-primary-light">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative">
              {/* Placeholder for mobile app mockup - will be replaced with generated image */}
              <div className="w-full max-w-md mx-auto aspect-[3/4] bg-gradient-to-br from-primary-light/20 to-accent/20 rounded-3xl shadow-hero backdrop-blur-sm border border-primary-foreground/20 flex items-center justify-center">
                <div className="text-center text-primary-foreground">
                  <div className="w-16 h-16 bg-primary/30 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                    <Play size={24} />
                  </div>
                  <p className="text-sm opacity-80">Mobile App Preview</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-card">
                <ArrowRight size={20} className="text-accent-foreground" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-comfort rounded-full flex items-center justify-center shadow-card">
                <Play size={24} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;