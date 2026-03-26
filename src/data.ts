export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  category: 'App' | 'Web' | 'Editing' | 'Other';
  featured: boolean;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'Other';
  proficiency: number;
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export const skillsData: Skill[] = [
  { name: 'React.js', category: 'Frontend', proficiency: 95 },
  { name: 'HTML/CSS', category: 'Frontend', proficiency: 98 },
  { name: 'JavaScript', category: 'Frontend', proficiency: 90 },
  { name: 'Tailwind CSS', category: 'Frontend', proficiency: 95 },
  { name: 'GSAP / Framer', category: 'Frontend', proficiency: 85 },
  { name: 'Node.js', category: 'Backend', proficiency: 88 },
  { name: 'Express.js', category: 'Backend', proficiency: 85 },
  { name: 'MongoDB', category: 'Database', proficiency: 82 },
  { name: 'Premiere Pro', category: 'Tools', proficiency: 95 },
  { name: 'After Effects', category: 'Tools', proficiency: 85 }
];

export const educationData: Education[] = [
  {
    institution: 'SRMU, Lucknow',
    degree: 'B.Tech + MBA (Graduation)',
    fieldOfStudy: 'Computer Science & Management',
    startDate: '2023',
    endDate: 'Present',
    description: 'Pursuing integrated dual degree — 3rd year. Focused on Full-Stack App Development, modern Web Technologies, and Business Strategy.',
    current: true
  },
  {
    institution: 'City Montessori School, Lucknow',
    degree: 'Intermediate (12th)',
    fieldOfStudy: 'Science',
    startDate: '2021',
    endDate: '2022',
    description: 'Completed Intermediate education with a focus on Science stream.',
    current: false
  },
  {
    institution: 'City Montessori School, Lucknow',
    degree: 'High School (10th)',
    fieldOfStudy: 'General',
    startDate: '2019',
    endDate: '2021',
    description: 'Completed High School education with strong academic performance.',
    current: false
  }
];

export const projectsData: Project[] = [
  {
    id: '1',
    title: 'ByteBound Video Editing Portfolio',
    description: 'Professional showreel and digital agency platform offering modern web solutions and premium video editing services.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    liveUrl: 'https://www.bytebound.in',
    githubUrl: '',
    category: 'Web',
    featured: true
  },
  {
    id: '2',
    title: 'Modern E-Commerce Mobile App',
    description: 'Cross-platform mobile application with advanced feature sets, state management, and smooth animations.',
    techStack: ['React Native', 'Express', 'MongoDB', 'Redux'],
    imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
    category: 'App',
    featured: true
  },
  {
    id: '3',
    title: 'Next-Gen 3D Web Experience',
    description: 'Immersive portfolio incorporating Three.js and custom GLSL shaders for a unique visual experience.',
    techStack: ['Three.js', 'React', 'GSAP', 'WebGL'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    liveUrl: '#',
    githubUrl: '#',
    category: 'Web',
    featured: false
  }
];

export const personalInfo = {
  name: "Aditya Mohan",
  title: "App Developer | Video Editor",
  email: "mohanaditya47@gmail.com",
  whatsapp: "+917068934657",
  instagram: "adi_vibes._",
  whatsappMessage: "Hi Aditya, I want to connect with you regarding your work."
};
