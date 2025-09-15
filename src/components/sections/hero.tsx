import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[80vh] min-h-[500px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
              Jawahar Vidyarthi Gruha
            </h1>
            <p className="text-lg text-gray-200 md:text-xl">
              Celebrate your most cherished moments at Nagpur's landmark venue, where tradition meets elegance.
            </p>
            <Button size="lg" asChild>
              <Link href="#availability">Check Availability</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
