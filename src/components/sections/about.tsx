
'use client';

import { Image } from '@imagekit/react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { IndianMotifIcon } from '@/components/icons/indian-motif-icon';

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-image');

  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold">
              Our Heritage
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              A Legacy of Community and Celebration
            </h2>
            <IndianMotifIcon className="h-auto w-16" />
            <p className="text-muted-foreground">
              Jawahar Vidyarthi Gruha is more than just a venue; it is a cornerstone of the Teli Samaj community in Nagpur. Founded with the vision of providing a distinguished space for social gatherings, weddings, and cultural events, our history is deeply intertwined with the growth and traditions of our community.
            </p>
            <p className="text-muted-foreground">
              For decades, we have been the proud host of countless joyous occasions, each adding to our rich tapestry of shared memories. We are committed to upholding this legacy by offering a place of warmth, elegance, and impeccable service.
            </p>
          </div>
          <div className="relative">
            {aboutImage && (
              <Image
                path={aboutImage.path}
                alt={aboutImage.description}
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                lqip={{ active: true }}
              />
            )}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-accent rounded-lg -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
