import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteContent } from '@/data/content';

const FAQSection = () => {
  const { faq } = siteContent;

  return (
    <section id="faq" className="section-padding bg-feature-bg">
      <div className="container-custom">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            {faq.title}
          </h2>
          <p className="text-xl text-accent max-w-3xl mx-auto">
            {faq.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faq.items.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="card-gradient rounded-2xl px-8 py-2 shadow-soft border border-border/50 hover:shadow-card transition-smooth"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary transition-smooth py-6">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Additional help section */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center space-y-4 p-8 card-gradient rounded-2xl shadow-card border border-border/50">
            <h4 className="text-xl font-semibold text-foreground">
              Still Have Questions?
            </h4>
            <p className="text-muted-foreground max-w-md">
              Our customer support team is available 24/7 to help you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center space-x-3 px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-sm text-foreground">Live Chat Available</span>
              </div>
              <div className="flex items-center space-x-3 px-4 py-2 bg-comfort/10 rounded-lg border border-comfort/20">
                <div className="w-3 h-3 bg-comfort rounded-full"></div>
                <span className="text-sm text-foreground">Phone Support 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;