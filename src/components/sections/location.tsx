import { MapPin } from 'lucide-react';

export default function LocationSection() {
  const googleMapsUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1540.8261986876892!2d79.05964178040689!3d21.14797200417334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c05f375942d9%3A0xaa15ad993edafe90!2sJawahar%20Vidyarthi%20Gruha!5e0!3m2!1sen!2sin!4v1757942400975!5m2!1sen!2sin`;

  return (
    <section id="location" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Location</h2>
          <p className="mt-4 text-muted-foreground flex items-center justify-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Jawahar Vidyarthi Gruha, Civil Lines, Nagpur, Maharashtra 440001
          </p>
        </div>
        <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border shadow-lg">
          <iframe
            src={googleMapsUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Jawahar Vidyarthi Gruha Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
