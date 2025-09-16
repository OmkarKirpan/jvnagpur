
'use client';

import { Image } from '@imagekit/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Video } from 'lucide-react';

export default function GallerySection() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Explore Our Venue</h2>
          <p className="mt-4 text-muted-foreground">
            Discover the elegance and versatility of Jawahar Vidyarthi Gruha. Each space is designed to make your event unforgettable.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <Card key={image.id} className="overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardContent className="p-0">
                <Image
                  path={image.path}
                  alt={image.description}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover aspect-[4/3]"
                  lqip={{ active: true }}
                />
              </CardContent>
              <CardHeader>
                <CardDescription>{image.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
          <Card className="flex flex-col items-center justify-center bg-primary/10 text-center p-6 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground mb-4">
                  <Video className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline">360° Virtual Tour</CardTitle>
                <CardDescription>
                  Walk through our venue from the comfort of your home.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button>Start Tour</Button>
              </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
