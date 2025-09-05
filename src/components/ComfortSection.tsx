import { Check, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/data/content';

const ComfortSection = () => {
  const { comfort } = siteContent;

  return (
    <section className="section-padding bg-comfort-light">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 px-4 py-2 bg-comfort/10 rounded-full border border-comfort/20">
                <Heart size={20} className="text-comfort" />
                <span className="text-comfort font-medium">Comfort First</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                {comfort.title}
              </h2>
              <p className="text-xl text-comfort font-medium">
                {comfort.subtitle}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {comfort.description}
              </p>
            </div>

            <div className="space-y-4">
              {comfort.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-comfort rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={16} className="text-white" />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button variant="comfort" size="lg">
                Experience the Difference
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative">
              {/* Comfort visualization */}
              <div className="w-full max-w-md mx-auto aspect-square rounded-3xl card-gradient shadow-card border border-border/50 p-8 flex flex-col items-center justify-center space-y-6">
                <div className="w-32 h-32 bg-comfort/20 rounded-full flex items-center justify-center">
                  <Heart size={48} className="text-comfort" />
                </div>
                <div className="text-center space-y-2">
                  <h4 className="text-xl font-semibold text-foreground">Premium Comfort</h4>
                  <p className="text-muted-foreground">Engineered for well-being</p>
                </div>
              </div>

              {/* Floating comfort features */}
              <div className="absolute -top-4 -right-4 bg-background shadow-card rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-comfort rounded-full"></div>
                  <span className="text-sm font-medium text-foreground">Ergonomic</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-background shadow-card rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-sm font-medium text-foreground">Advanced Tech</span>
                </div>
              </div>

              <div className="absolute top-1/2 -right-8 bg-background shadow-card rounded-xl p-4 border border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full"></div>
                  <span className="text-sm font-medium text-foreground">Durable</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comfort metrics */}
        <div className="mt-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 card-gradient rounded-2xl shadow-soft border border-border/50">
              <div className="text-3xl font-bold text-comfort mb-2">98%</div>
              <div className="text-muted-foreground">User Satisfaction</div>
            </div>
            <div className="text-center p-6 card-gradient rounded-2xl shadow-soft border border-border/50">
              <div className="text-3xl font-bold text-primary mb-2">15hrs</div>
              <div className="text-muted-foreground">Average Daily Use</div>
            </div>
            <div className="text-center p-6 card-gradient rounded-2xl shadow-soft border border-border/50">
              <div className="text-3xl font-bold text-accent mb-2">5★</div>
              <div className="text-muted-foreground">Comfort Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComfortSection;