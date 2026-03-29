import { Project, Service, Experience, BlogPost } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'SaaS Analytics Dashboard',
    description: 'A comprehensive analytics platform for SaaS businesses with real-time data visualization and predictive insights.',
    image: 'https://picsum.photos/seed/saas/800/600',
    tech: ['Next.js', 'TypeScript', 'D3.js', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'Web App'
  },
  {
    id: '2',
    title: 'E-commerce Engine',
    description: 'High-performance headless e-commerce solution with custom checkout flow and multi-vendor support.',
    image: 'https://picsum.photos/seed/shop/800/600',
    tech: ['Node.js', 'React', 'MongoDB', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'E-commerce'
  },
  {
    id: '3',
    title: 'AI Content Generator',
    description: 'Leveraging LLMs to generate high-quality marketing copy and social media content automatically.',
    image: 'https://picsum.photos/seed/ai/800/600',
    tech: ['Python', 'FastAPI', 'React', 'OpenAI'],
    liveUrl: '#',
    githubUrl: '#',
    category: 'AI/ML'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Building fast, responsive, and accessible websites using modern frameworks and best practices.',
    icon: 'Globe',
    outcome: 'Increased performance and better user engagement.'
  },
  {
    id: '2',
    title: 'SaaS Development',
    description: 'End-to-end development of scalable SaaS products with complex business logic and integrations.',
    icon: 'Layers',
    outcome: 'Scalable architecture ready for rapid user growth.'
  },
  {
    id: '3',
    title: 'API Development',
    description: 'Designing and implementing robust, secure, and well-documented RESTful and GraphQL APIs.',
    icon: 'Cpu',
    outcome: 'Seamless integration between your services and third-party apps.'
  },
  {
    id: '4',
    title: 'UI/UX Integration',
    description: 'Translating complex designs into pixel-perfect, interactive, and user-friendly interfaces.',
    icon: 'Palette',
    outcome: 'A polished product that users love to interact with.'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'Tech Innovators Inc.',
    role: 'Senior Full Stack Developer',
    period: '2022 - Present',
    description: [
      'Led the development of a flagship SaaS product, increasing revenue by 40%.',
      'Mentored junior developers and implemented CI/CD pipelines.',
      'Optimized database queries, reducing load times by 60%.'
    ]
  },
  {
    id: '2',
    company: 'Creative Digital Agency',
    role: 'Full Stack Developer',
    period: '2020 - 2022',
    description: [
      'Developed custom web solutions for high-profile clients.',
      'Integrated various third-party APIs and payment gateways.',
      'Collaborated with designers to ensure high-quality UI/UX.'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Optimizing React Performance for Large Scale Apps',
    excerpt: 'Learn the advanced techniques to keep your React applications snappy even with massive data sets.',
    date: 'March 15, 2024',
    readTime: '8 min read',
    image: 'https://picsum.photos/seed/blog1/800/400'
  },
  {
    id: '2',
    title: 'The Future of SaaS Architecture in 2024',
    excerpt: 'Exploring the shift towards serverless, edge computing, and AI-driven microservices.',
    date: 'February 28, 2024',
    readTime: '12 min read',
    image: 'https://picsum.photos/seed/blog2/800/400'
  }
];

export const TECH_STACK = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  Backend: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL'],
  DevOps: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Terraform'],
  Tools: ['Figma', 'Postman', 'Sentry', 'Mixpanel', 'Linear']
};
