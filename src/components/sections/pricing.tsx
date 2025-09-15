import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { IndianMotifIcon } from '../icons/indian-motif-icon';

const packages = [
  {
    name: 'Essential Celebration',
    price: 'Contact for price',
    description: 'Perfect for intimate gatherings and pre-wedding functions.',
    features: [
      'Main Hall Access (4 hours)',
      'Basic Seating Arrangement',
      'Standard Lighting',
      'Cleaning Services',
    ],
  },
  {
    name: 'Grand Wedding',
    price: 'Contact for price',
    description: 'Our most popular package for a complete wedding day experience.',
    features: [
      'Full Day Venue Access (8 hours)',
      'Main Hall & Dining Area',
      'Elegant Stage Setup',
      'Premium Sound System',
      'Dedicated Event Coordinator',
    ],
    popular: true,
  },
  {
    name: 'Royal Affair',
    price: 'Contact for price',
    description: 'The ultimate package for a lavish and unforgettable event.',
    features: [
      'Exclusive 2-Day Venue Access',
      'All Venue Spaces Included',
      'Custom Floral Decorations',
      'Valet Parking Service',
      'Bridal & Groom Suites',
    ],
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Packages & Pricing</h2>
          <p className="mt-4 text-muted-foreground">
            Choose the perfect package for your special day. Our vegetarian catering starts from{' '}
            <span className="font-bold text-primary">₹700 per plate</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`flex flex-col ${pkg.popular ? 'border-primary border-2 shadow-lg' : ''}`}
            >
              {pkg.popular && (
                <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className="items-center text-center">
                <CardTitle className="font-headline text-2xl">{pkg.name}</CardTitle>
                <CardDescription>{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold font-headline">{pkg.price}</span>
                </div>
                 <IndianMotifIcon className="mx-auto my-4"/>
                <ul className="space-y-3 text-sm">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={pkg.popular ? 'default' : 'outline'}>
                  Enquire Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
