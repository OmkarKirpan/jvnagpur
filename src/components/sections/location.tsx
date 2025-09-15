import { MapPin } from 'lucide-react';

export default function LocationSection() {
  const googleMapsUrl = `https://maps.google.com/maps?q=21.14837596060121,79.06244061247095&hl=en&z=16&output=embed`;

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
