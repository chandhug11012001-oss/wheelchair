import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { siteContent } from '@/data/content';

const Footer = () => {
  const { footer } = siteContent;

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom">
        {/* Main footer content */}
        <div className="section-padding border-b border-background/20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-primary-light mb-3">
                  {footer.company.name}
                </h3>
                <p className="text-background/80 leading-relaxed">
                  {footer.company.description}
                </p>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-3">
                  <MapPin size={16} className="text-primary-light mt-0.5 flex-shrink-0" />
                  <span className="text-background/80">{footer.company.address}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={16} className="text-primary-light flex-shrink-0" />
                  <span className="text-background/80">{footer.company.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={16} className="text-primary-light flex-shrink-0" />
                  <span className="text-background/80">{footer.company.email}</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-background mb-6">Services</h4>
              <ul className="space-y-3">
                {footer.links.services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-background/80 hover:text-primary-light transition-smooth"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-semibold text-background mb-6">Support</h4>
              <ul className="space-y-3">
                {footer.links.support.map((support, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-background/80 hover:text-primary-light transition-smooth"
                    >
                      {support}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-lg font-semibold text-background mb-6">Company</h4>
              <ul className="space-y-3">
                {footer.links.company.map((company, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-background/80 hover:text-primary-light transition-smooth"
                    >
                      {company}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-background/80">
              <span>Made with</span>
              <Heart size={16} className="text-red-400 fill-current" />
              <span>for accessibility and independence</span>
            </div>
            
            <div className="flex items-center space-x-6">
              {footer.social.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="text-background/80 hover:text-primary-light transition-smooth"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-background/20 text-center text-sm text-background/60">
            <p>&copy; 2024 {footer.company.name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;