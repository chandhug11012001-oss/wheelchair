import { ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/data/content';

const WheelchairTypes = () => {
  const { wheelchairTypes } = siteContent;

  return (
    <section id="products" className="section-padding">
      <div className="container-custom">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {wheelchairTypes.title}
          </h2>
          <p className="text-xl text-accent max-w-3xl mx-auto">
            {wheelchairTypes.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {wheelchairTypes.categories.map((category, index) => (
            <div
              key={index}
              className="group card-gradient rounded-2xl p-8 shadow-soft hover:shadow-card transition-smooth border border-border/50"
            >
              <div className="space-y-6">
                {/* Category header */}
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 mx-auto primary-gradient rounded-2xl flex items-center justify-center group-hover:scale-110 transition-bounce">
                    <Star size={32} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    {category.type}
                  </h3>
                  <p className="text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                {/* Models */}
                <div className="space-y-3">
                  <h4 className="font-medium text-foreground">Available Models:</h4>
                  {category.models.map((model, modelIndex) => (
                    <div key={modelIndex} className="flex items-center space-x-3 p-3 bg-feature-bg rounded-lg">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-foreground">{model}</span>
                    </div>
                  ))}
                </div>

                {/* Price range */}
                <div className="p-4 bg-comfort-light rounded-lg border border-comfort/20">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Starting from</div>
                    <div className="text-2xl font-bold text-comfort">
                      {category.priceRange}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <Button 
                  variant="outline" 
                  className="w-full group-hover:border-primary group-hover:text-primary transition-smooth"
                >
                  View Details
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison help */}
        <div className="mt-16">
          <div className="card-gradient rounded-2xl p-8 shadow-card border border-border/50 text-center space-y-6">
            <h4 className="text-2xl font-semibold text-foreground">
              Not Sure Which Type is Right for You?
            </h4>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our mobility specialists will assess your needs and recommend the perfect wheelchair solution. 
              Get a free consultation with no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg">
                Free Consultation
              </Button>
              <Button variant="outline" size="lg">
                Compare Models
              </Button>
            </div>
          </div>
        </div>

        {/* Additional features showcase */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-feature-bg rounded-xl">
            <div className="text-2xl font-bold text-primary mb-2">100+</div>
            <div className="text-sm text-muted-foreground">Model Variants</div>
          </div>
          <div className="text-center p-6 bg-feature-bg rounded-xl">
            <div className="text-2xl font-bold text-accent mb-2">Custom</div>
            <div className="text-sm text-muted-foreground">Modifications</div>
          </div>
          <div className="text-center p-6 bg-feature-bg rounded-xl">
            <div className="text-2xl font-bold text-comfort mb-2">3-5yr</div>
            <div className="text-sm text-muted-foreground">Warranty</div>
          </div>
          <div className="text-center p-6 bg-feature-bg rounded-xl">
            <div className="text-2xl font-bold text-foreground mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WheelchairTypes;