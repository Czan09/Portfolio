import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  const avatarImage = PlaceHolderImages.find((img) => img.id === 'avatar');

  return (
    <section id="hero" className="relative w-full h-[calc(100vh-4rem)] flex items-center justify-center text-center">
      <div className="container px-4 md:px-6 z-10">
        <div className="flex flex-col items-center space-y-6">
          {avatarImage && (
            <Image
              src={avatarImage.imageUrl}
              alt={avatarImage.description}
              width={144}
              height={144}
              className="rounded-full object-cover border-4 border-primary shadow-lg"
              data-ai-hint={avatarImage.imageHint}
              priority
            />
          )}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none font-headline">
              Shrijan Man Singh
            </h1>
            <p className="text-lg text-foreground/80 md:text-xl">
              React.js Developer &amp; Aspiring Intern
            </p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button asChild size="lg">
              <Link href="#projects">
                View My Work
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="/resume.pdf" download>
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <Link href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-8 w-8 text-foreground/50 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
