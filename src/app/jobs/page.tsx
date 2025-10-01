
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { jobMatches } from '@/lib/mock-data';
import { JobCard } from '@/components/jobs/job-card';
import { X, Heart, Undo } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function JobsPage() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [hasInteracted, setHasInteracted] = React.useState(false);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    const onPointerDown = () => {
        setHasInteracted(true);
    };

    api.on('select', onSelect);
    api.on('pointerDown', onPointerDown);

    onSelect(); // Set initial state

    const swipeHintTimeout = setTimeout(() => {
        if (!hasInteracted) {
            api.scrollNext();
            const returnTimeout = setTimeout(() => {
                api.scrollPrev();
            }, 600);
             return () => clearTimeout(returnTimeout);
        }
    }, 1200);


    return () => {
      api.off('select', onSelect);
      api.off('pointerDown', onPointerDown);
      clearTimeout(swipeHintTimeout);
    };
  }, [api, hasInteracted]);

  const handleAction = (action: 'prev' | 'next' | 'undo' | 'superlike') => {
    if (!api) return;
    setHasInteracted(true);
    switch (action) {
      case 'next':
        api.scrollNext();
        break;
      case 'prev':
        api.scrollPrev();
        break;
      case 'undo':
        api.scrollPrev(); // For now, undo just goes back
        break;
      case 'superlike':
        // Handle superlike logic
        api.scrollNext();
        break;
    }
  };

  return (
    <div className="w-full text-foreground flex flex-col flex-grow items-center justify-center p-4 md:p-6 lg:p-8 relative pb-28 lg:pb-0">
      <main className="w-full flex flex-col items-center gap-8">
        <h1 className="font-headline text-2xl md:text-3xl text-center">Your Job Matches</h1>
        <div className="w-full flex flex-col items-center gap-8 lg:gap-16">
        <Carousel
          setApi={setApi}
          className="w-full max-w-md lg:max-w-4xl"
          opts={{
            align: 'center',
            loop: true,
          }}
        >
          <CarouselContent className="-ml-4 py-4">
            {jobMatches.map((job, index) => (
              <CarouselItem
                key={job.id}
                className="pl-4 md:basis-3/4 lg:basis-1/2"
              >
                <div
                  className={`transition-all duration-300 ease-out ${
                    index === current ? 'scale-100' : 'scale-90 opacity-50'
                  }`}
                >
                  <JobCard job={job} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-20 flex justify-center py-4 bg-background/50 backdrop-blur-md border-t border-border lg:relative lg:bg-transparent lg:backdrop-blur-none lg:border-t-0 lg:py-8">
          <div className="flex items-center justify-center gap-2 md:gap-4">
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 hover:text-yellow-500 bg-card/50 backdrop-blur-sm active:bg-yellow-500 active:text-white"
              onClick={() => handleAction('undo')}
            >
              <Undo className="w-6 h-6 md:w-8 md:h-8" />
              <span className="sr-only">Undo</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-primary/50 text-primary hover:bg-primary/10 hover:text-primary bg-card/50 backdrop-blur-sm active:bg-primary active:text-primary-foreground"
              onClick={() => handleAction('prev')}
            >
              <X className="w-10 h-10 md:w-12 md:h-12" />
              <span className="sr-only">Dislike</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-green-500/50 text-green-500 hover:bg-green-500/10 hover:text-green-500 bg-card/50 backdrop-blur-sm active:bg-green-500 active:text-white"
              onClick={() => handleAction('next')}
            >
              <Heart className="w-8 h-8 md:w-10 md:h-10" />
              <span className="sr-only">Like</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-blue-500/50 text-blue-500 hover:bg-blue-500/10 hover:text-blue-500 bg-card/50 backdrop-blur-sm active:bg-blue-500 active:text-white"
              onClick={() => handleAction('superlike')}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 md:w-8 md:h-8"
              >
                <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6.1 6.5-5.8-3-5.8 3 .1-6.5-4.7-4.6 6.5-.9L12 2.6z" />
              </svg>
              <span className="sr-only">Superlike</span>
            </Button>
          </div>
        </div>
    </div>
  );
}
