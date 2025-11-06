import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveDemoUrl: string;
  githubUrl: string;
  image: ImagePlaceholder;
};

const projectImages = {
  'project-1': PlaceHolderImages.find(p => p.id === 'project-1')!,
  'project-2': PlaceHolderImages.find(p => p.id === 'project-2')!,
  'project-3': PlaceHolderImages.find(p => p.id === 'project-3')!,
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Restaurant Ordering System',
    description: 'A comprehensive restaurant ordering system that allows customers to browse the menu, place orders, and make payments, and for staff to manage orders.',
    techStack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    liveDemoUrl: '#',
    githubUrl: '#',
    image: projectImages['project-1'],
  },
  {
    id: '2',
    title: 'Flutter Music Playing App (In Progress)',
    description: 'A sleek music player application built with Flutter, featuring local music playback, playlist creation, and a beautiful, intuitive user interface.',
    techStack: ['Flutter', 'Dart', 'Provider'],
    liveDemoUrl: '#',
    githubUrl: '#',
    image: projectImages['project-2'],
  },
  {
    id: '3',
    title: 'Portfolio Website V1',
    description: 'A previous version of my personal portfolio, built to showcase my skills in vanilla React and explore different design concepts.',
    techStack: ['React.js', 'JavaScript', 'CSS Modules', 'Framer Motion'],
    liveDemoUrl: '#',
    githubUrl: '#',
    image: projectImages['project-3'],
  },
];
