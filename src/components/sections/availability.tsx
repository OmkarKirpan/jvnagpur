'use client';

import * as React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AvailabilitySection() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  
  // Example of booked dates. In a real app, this would come from a database.
  const bookedDates = [
    new Date(2024, 7, 10), 
    new Date(2024, 7, 12), 
    new Date(2024, 7, 25),
    new Date(2024, 8, 5),
    new Date(2025, 10, 10),
  ];

  React.useEffect(() => {
    if (date) {
      // You could update a form field here
      console.log('Selected date:', date.toLocaleDateString());
    }
  }, [date]);

  return (
    <section id="availability" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Check Our Availability</h2>
          <p className="mt-4 text-muted-foreground">
            Select a date to see if we are available for your event. Booked dates are not selectable.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-6 flex justify-center items-center bg-secondary">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={bookedDates}
                className="p-0"
                fromDate={new Date()}
              />
            </div>
            <div className="p-8">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="font-headline text-2xl">Request a Booking</CardTitle>
                <CardDescription>
                  {date ? `You have selected ${date.toLocaleDateString()}.` : 'Please select a date from the calendar.'}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Your Name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="you@example.com" required />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="date">Selected Date</Label>
                    <Input id="date" type="text" value={date ? date.toLocaleDateString() : 'No date selected'} readOnly disabled />
                  </div>
                  <Button type="submit" className="w-full" disabled={!date}>
                    Submit Inquiry
                  </Button>
                </form>
              </CardContent>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
