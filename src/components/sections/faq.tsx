import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: "What is your policy on alcohol?",
    answer: "To maintain a family-friendly and traditional atmosphere, we have a strict no-alcohol policy on our premises. We do not permit the consumption or serving of alcoholic beverages.",
  },
  {
    question: "Is non-vegetarian food allowed?",
    answer: "Our venue is strictly vegetarian. All catering, whether provided by our partners or external vendors, must adhere to a vegetarian-only menu. This is a core part of our community's values.",
  },
  {
    question: "What are the venue's operational timings?",
    answer: "The venue is typically available for events from 9:00 AM to 11:00 PM. Specific timings can be adjusted based on the package and event type. Please discuss your requirements with our event coordinator.",
  },
  {
    question: "Do you provide in-house catering?",
    answer: "Yes, we have a panel of esteemed vegetarian caterers who offer a wide range of delicious cuisines starting from ₹700 per plate. You can choose from our list or, under certain conditions, bring your own licensed vegetarian caterer.",
  },
  {
    question: "What is the venue's capacity?",
    answer: "Our main hall can comfortably accommodate up to 500 guests in a theatre-style seating and up to 300 guests for a banquet-style setup. The dining area has a capacity for 200 guests at a time.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Find answers to common questions about our venue and policies.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
