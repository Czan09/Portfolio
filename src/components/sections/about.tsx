import Image from 'next/image';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">About Me</h2>
            <p className="text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I'm a passionate and driven developer with a strong foundation in modern web technologies. Currently pursuing my degree in Computer Science, I am deeply interested in building beautiful, functional, and user-centric web applications. My journey into coding started with a curiosity for how things work, and it has evolved into a full-fledged passion for creating and problem-solving.
            </p>
            <p className="text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I thrive in collaborative environments and am always eager to learn from experienced professionals. I'm actively seeking an internship opportunity where I can contribute my skills in React.js and front-end development, while continuing to grow as a software engineer.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://picsum.photos/seed/about-me/500/500"
              data-ai-hint="person working"
              alt="A picture of the developer working"
              width={400}
              height={400}
              className="rounded-lg object-cover shadow-2xl transform transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
