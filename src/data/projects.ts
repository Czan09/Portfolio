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
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce website built with Next.js and Stripe for payments. Users can browse products, add to cart, and checkout securely.',
    techStack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    liveDemoUrl: '#',
    githubUrl: '#',
    image: projectImages['project-1'],
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A Kanban-style task management application with drag-and-drop functionality, real-time updates using Firebase, and user authentication.',
    techStack: ['React.js', 'Firebase', 'Zustand', 'React-dnd', 'Tailwind CSS'],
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
