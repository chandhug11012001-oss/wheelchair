import { Smartphone, Clock, Settings, Shield } from 'lucide-react';
import { siteContent } from '@/data/content';

const iconMap = {
  Smartphone,
  Clock,
  Settings,
  Shield,
};

const FeaturesSection = () => {
  const { features } = siteContent;

  return (
    <section id="features" className="section-padding">
      <div className="container-custom">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {features.title}
          </h2>
          <p className="text-xl text-accent max-w-3xl mx-auto">
            {features.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.items.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="group text-center space-y-6 p-8 rounded-2xl card-gradient shadow-soft hover:shadow-card transition-smooth border border-border/50"
              >
                <div className="w-16 h-16 mx-auto primary-gradient rounded-2xl flex items-center justify-center group-hover:scale-110 transition-bounce shadow-soft">
                  <IconComponent size={32} className="text-primary-foreground" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional visual elements */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 p-6 bg-feature-bg rounded-2xl shadow-soft">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-comfort">50+</div>
              <div className="text-sm text-muted-foreground">Locations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;