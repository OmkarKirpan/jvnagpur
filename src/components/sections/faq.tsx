import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    question: "What is your policy on alcohol?",
    answer: "To maintain a family-friendly and traditional atmosphere, we have a strict no-alcohol policy. Alcohol is not permitted on the premises, and we do not allow outside alcohol. There are no corkage charges as it is not applicable.",
  },
  {
    question: "Is non-vegetarian food allowed?",
    answer: "Our venue is strictly vegetarian. Outside catering is allowed, but it must be vegetarian only. Non-vegetarian food is strictly prohibited.",
  },
  {
    question: "What are the venue's operational timings?",
    answer: "The venue operates from 7:00 AM to 6:00 PM. The venue closes at 6:00 PM. However, overnight weddings are permitted. Please discuss your specific requirements with our event coordinator.",
  },
  {
    question: "Do you provide in-house catering or food?",
    answer: "The venue does not provide food or catering services. You are welcome to bring in your own outside caterer, provided they serve strictly vegetarian food.",
  },
  {
    question: "What is the venue's capacity?",
    answer: "Our main hall can comfortably accommodate a large number of guests. We have fully air-conditioned halls and ample parking space for up to 50 vehicles.",
  },
  {
    question: "What is the booking and cancellation policy?",
    answer: "The total booking amount is ₹66,500. Please note that bookings are non-cancellable. Taxes on food and beverages are applicable at 18%.",
  },
  {
    question: "Are there any restrictions on decorations?",
    answer: "We have in-house décor services available and outside decorators are not permitted. This ensures a consistent standard of quality and aesthetics for all events held at our venue.",
  },
  {
    question: "Are traditional ceremonies like Baarat, Hawan, and firecrackers allowed?",
    answer: "Yes, Baarat, Hawan ceremonies, and firecrackers are all permitted. We aim to accommodate traditional wedding rituals.",
  },
  {
    question: "Is there lodging available at the venue?",
    answer: "No, rooms are not available for lodging. However, we do provide 4 complimentary air-conditioned changing rooms for the convenience of your party.",
  },
  {
    question: "What is the policy on music?",
    answer: "Music is a wonderful part of any celebration. However, late-night music is not allowed to ensure we respect the peace of the surrounding area.",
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
