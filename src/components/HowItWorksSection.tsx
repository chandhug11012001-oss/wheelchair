import { ArrowRight } from 'lucide-react';
import { siteContent } from '@/data/content';

const HowItWorksSection = () => {
  const { howItWorks } = siteContent;

  return (
    <section id="how-it-works" className="section-padding">
      <div className="container-custom">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {howItWorks.title}
          </h2>
          <p className="text-xl text-accent max-w-3xl mx-auto">
            {howItWorks.subtitle}
          </p>
        </div>

        <div className="relative">
          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="group text-center space-y-6">
                  {/* Step number */}
                  <div className="relative">
                    <div className="w-20 h-20 mx-auto primary-gradient rounded-full flex items-center justify-center shadow-soft group-hover:shadow-hero transition-smooth">
                      <span className="text-2xl font-bold text-primary-foreground">
                        {step.step}
                      </span>
                    </div>
                    
                    {/* Connector line (hidden on last step) */}
                    {index < howItWorks.steps.length - 1 && (
                      <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-primary to-accent/50 z-0"></div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile connector lines */}
          <div className="lg:hidden flex justify-center mt-8 space-x-2">
            {howItWorks.steps.map((_, index) => (
              <div key={index} className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                {index < howItWorks.steps.length - 1 && (
                  <ArrowRight size={16} className="mx-2 text-accent" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center space-y-6 p-8 card-gradient rounded-2xl shadow-card border border-border/50">
            <div className="space-y-3">
              <h4 className="text-2xl font-semibold text-foreground">
                Ready to Get Started?
              </h4>
              <p className="text-muted-foreground max-w-md">
                Our mobility experts are standing by to help you find the perfect solution
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="px-6 py-3 bg-comfort/10 rounded-lg border border-comfort/20">
                <div className="text-comfort font-semibold">Free Consultation</div>
                <div className="text-sm text-muted-foreground">No obligation assessment</div>
              </div>
              <div className="px-6 py-3 bg-primary/10 rounded-lg border border-primary/20">
                <div className="text-primary font-semibold">Quick Response</div>
                <div className="text-sm text-muted-foreground">24-48 hour setup</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;