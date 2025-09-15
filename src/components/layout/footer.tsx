import Link from 'next/link';
import { Sprout, Mail, MapPin, Phone } from 'lucide-react';

const navLinks = [
  { href: '#gallery', label: 'Gallery' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#availability', label: 'Availability' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary" id="contact">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="flex flex-col items-start">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <Sprout className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold">Jawahar Vidyarthi Gruha</span>
            </Link>
            <p className="max-w-xs text-muted-foreground">
              An elegant venue in the heart of Nagpur, perfect for your special occasions.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:gap-4 lg:col-span-2 lg:grid-cols-3">
            <div>
              <h3 className="mb-4 font-headline text-lg font-semibold">Quick Links</h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm transition-colors hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-headline text-lg font-semibold">Contact Us</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                  <span>Jawahar Vidyarthi Gruha, Civil Lines, Nagpur, Maharashtra 440001</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                  <a href="mailto:contact@jvg-nagpur.com" className="hover:text-primary">
                    contact@jvg-nagpur.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                  <a href="tel:+911234567890" className="hover:text-primary">
                    +91 12345 67890
                  </a>
                </li>
              </ul>
            </div>
             <div className="hidden lg:block">
              <h3 className="mb-4 font-headline text-lg font-semibold">Our Commitment</h3>
              <p className="text-sm text-muted-foreground">
                We are proud to serve the community with a tradition of excellence and a commitment to making every event unforgettable. Our venue operates with a strict vegetarian-only and alcohol-free policy.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Jawahar Vidyarthi Gruha. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
