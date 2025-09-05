import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/data/content';

const ServicesSection = () => {
  const { services } = siteContent;

  return (
    <section id="services" className="section-padding bg-feature-bg">
      <div className="container-custom">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {services.title}
          </h2>
          <p className="text-xl text-accent max-w-3xl mx-auto">
            {services.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.items.map((service, index) => (
            <div
              key={index}
              className="group card-gradient rounded-2xl p-8 shadow-soft hover:shadow-card transition-smooth border border-border/50"
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-comfort rounded-full flex items-center justify-center flex-shrink-0">
                        <Check size={14} className="text-white" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Button 
                    variant="outline" 
                    className="group-hover:border-primary group-hover:text-primary transition-smooth"
                  >
                    Learn More
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8 p-8 card-gradient rounded-2xl shadow-card border border-border/50">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Need a Custom Solution?
              </h4>
              <p className="text-muted-foreground">
                We create tailored mobility solutions for unique requirements
              </p>
            </div>
            <Button variant="accent" size="lg" className="flex-shrink-0">
              Contact Specialists
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;