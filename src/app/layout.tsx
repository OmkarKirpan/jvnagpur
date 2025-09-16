
'use client';

import type {Metadata} from 'next';
import {Toaster} from '@/components/ui/toaster';
import './globals.css';
import { ImageKitProvider } from '@imagekit/react';

// export const metadata: Metadata = {
//   title: 'Jawahar Vidyarthi Gruha, Civil Lines, Nagpur',
//   description: 'A premier venue for weddings and events in Civil Lines, Nagpur, with a rich community heritage.',
//   keywords: ['Banquet Halls', 'Wedding Lawns', 'Birthday Party Halls', 'Party Halls', 'Party Plots', 'Marriage Halls', 'Wedding Venue Nagpur', 'Event Space Nagpur'],
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <title>Jawahar Vidyarthi Gruha, Civil Lines, Nagpur</title>
        <meta name="description" content="A premier venue for weddings and events in Civil Lines, Nagpur, with a rich community heritage." />
        <meta name="keywords" content="Banquet Halls, Wedding Lawns, Birthday Party Halls, Party Halls, Party Plots, Marriage Halls, Wedding Venue Nagpur, Event Space Nagpur" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ImageKitProvider
          urlEndpoint="https://ik.imagekit.io/jvnagpur"
          transformationPosition="path"
        >
          {children}
        </ImageKitProvider>
        <Toaster />
      </body>
    </html>
  );
}
