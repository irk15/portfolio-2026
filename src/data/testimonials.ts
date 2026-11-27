import jayashreeImg from '@/assets/testimonials/jayashree.jpg';
import jessicaImg from '@/assets/testimonials/jessica.jpg';
import gopiImg from '@/assets/testimonials/gopi.jpg';
import lijoImg from '@/assets/testimonials/lijo.jpg';
import type { ImageMetadata } from 'astro';

export interface Testimonial {
  name: string;
  role: string;
  linkedin: string;
  quote: string;
  avatar: ImageMetadata;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Jayashree Dhamija',
    role: 'Senior Product Designer | Matter',
    linkedin: 'https://www.linkedin.com/in/jayashree-dhamija-aa5a88153',
    quote:
      "I've worked with Rohit, whose exceptional attention to detail and UX skills are outstanding. He's adept at problem-solving and understanding stakeholders, making him a valuable team member. Best wishes for his future endeavors.",
    avatar: jayashreeImg,
  },
  {
    name: 'Jessica Bredschneider',
    role: 'Program Coordinator | St. Lawrence College',
    linkedin: 'https://www.linkedin.com/in/jessicabredschneider',
    quote:
      "Rohit's passion for effective design is undeniable. His creativity shines through in projects, and his dedication to improving his skills is admirable.",
    avatar: jessicaImg,
  },
  {
    name: 'Gopi Krishna',
    role: 'Associate Consultant | Tata Consultancy Services',
    linkedin: 'https://www.linkedin.com/in/gopikrishr',
    quote:
      'Highly skilled UX designer, providing excellent design solutions and exceeding user expectations. I had always appreciated him for the commitment and dedication in delivering the designs to stakeholders.',
    avatar: gopiImg,
  },
  {
    name: 'Lijo Joseph',
    role: 'Associate Vice President Design | Air India',
    linkedin: 'https://www.linkedin.com/in/lijostevejoseph',
    quote:
      "Rohit is an outstanding designer, quick to learn and adapt to new tech. He excels in problem-solving and collaborates seamlessly. With a passion for innovation, he's a valuable asset to any project.",
    avatar: lijoImg,
  },
];
