import { Check, Smartphone, Zap } from 'lucide-react';
import { siteContent } from '@/data/content';

const MobileAppShowcase = () => {
  const { mobileApp } = siteContent;

  return (
    <section className="section-padding bg-feature-bg">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            {/* Mobile App Mockup */}
            <div className="relative max-w-sm mx-auto">
              <div className="aspect-[9/16] bg-gradient-to-br from-background to-secondary rounded-3xl shadow-card border border-border p-2">
                <div className="w-full h-full card-gradient rounded-2xl p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-lg font-semibold text-foreground">MobilityPro</div>
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Smartphone size={16} className="text-primary-foreground" />
                    </div>
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div className="h-32 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Zap size={32} className="text-primary" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-16 bg-accent/20 rounded-lg"></div>
                      <div className="h-16 bg-comfort/20 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating notifications */}
              <div className="absolute -right-4 top-20 bg-background shadow-card rounded-lg p-3 border border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-comfort rounded-full"></div>
                  <span className="text-xs text-foreground">Service Ready</span>
                </div>
              </div>
              
              <div className="absolute -left-4 bottom-32 bg-background shadow-card rounded-lg p-3 border border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-xs text-foreground">Connected</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                {mobileApp.title}
              </h2>
              <p className="text-xl text-accent font-medium">
                {mobileApp.subtitle}
              </p>
              <p className="text-lg text-muted-foreground">
                {mobileApp.description}
              </p>
            </div>

            <div className="space-y-4">
              {mobileApp.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-comfort rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={16} className="text-white" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center space-x-4">
                <div className="flex space-x-2">
                  <div className="w-8 h-8 bg-foreground/10 rounded flex items-center justify-center">
                    <span className="text-xs font-semibold">iOS</span>
                  </div>
                  <div className="w-8 h-8 bg-foreground/10 rounded flex items-center justify-center">
                    <span className="text-xs font-semibold">AND</span>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">Available on all platforms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppShowcase;