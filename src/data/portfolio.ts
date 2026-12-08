import resumePdf from '../assets/Karishma_R_Resume.pdf';
import graphicsEditorImage from '../assets/images/project_graphics_editor_1796211561585.jpg';
import hospitalManagementImage from '../assets/images/project_hospital_management_1796211560012.jpg';
import careerPilotPreview from '../assets/images/careerpilot-explorer.png';
import careerPilotProfile from '../assets/images/careerpilot-profile.png';
import careerPilotSkillGap from '../assets/images/careerpilot-skill-gap.png';
import careerPilotRoadmap from '../assets/images/careerpilot-roadmap.png';
import careerPilotResources from '../assets/images/careerpilot-learning-resources.png';

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlights: { label: string; value: string }[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  technologies: string[];
  summary: string;
  details: string[];
  image?: string;
  imageAlt?: string;
  galleryImages?: { src: string; alt: string }[];
  previewType: 'image' | 'portfolio-wireframe';
  githubUrl: string;
  isRepoSpecific: boolean;
  liveDemoUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export const PROFILE = {
  name: 'Karishma R.',
  headline:
    'Computer Science Undergraduate | Software Development | AI & Machine Learning | Data Science',
  location: 'Bengaluru, Karnataka, India',
  university: 'REVA University',
  degree:
    'B.Tech Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  expectedGraduation: '2029',
  intro:
    'Undergraduate specializing in Artificial Intelligence and Machine Learning at REVA University. Focused on writing structured software in Python and C, designing relational databases, and building analytical foundations for data-driven systems.',
  aboutParagraphs: [
    'I am a B.Tech Computer Science and Engineering (Artificial Intelligence & Machine Learning) undergraduate at REVA University, Bengaluru, with a strong interest in software development, artificial intelligence, machine learning, and data science.',
    'My academic and independent project work centers on understanding core engineering fundamentals—ranging from low-level memory management and coordinate geometry in C to relational schema integrity in MySQL and data analysis workflows in Python.',
    'I enjoy learning new technologies systematically and applying them to build clear, practical, and reliable software solutions.',
  ],
  resumePath: resumePdf,
  resumeFileName: 'Karishma_R_Resume.pdf',
  contact: {
    email: 'rkarish0606@gmail.com',
    linkedin: 'https://linkedin.com/in/karishma-r-3135a7384',
    github: 'https://github.com/karish-r',
    leetcode: 'https://leetcode.com/u/g5zd93FhR6',
  },
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'reva-btech',
    degree: 'B.Tech Computer Science and Engineering (AI & ML)',
    institution: 'REVA University',
    location: 'Bengaluru',
    period: 'Expected Graduation: 2029',
    highlights: [
      { label: 'Semester 1 SGPA', value: '9.70/10' },
      { label: 'Semester 2 SGPA', value: '9.95/10' },
    ],
  },
  {
    id: 'euroschool-xii',
    degree: 'Class XII: PCMC, CBSE',
    institution: 'EuroSchool',
    location: 'Bengaluru',
    period: '2023–2025',
    highlights: [{ label: 'Percentage', value: '75%' }],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    items: ['Python', 'C', 'Java (Basics)'],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    items: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'libraries',
    category: 'Libraries & Frameworks',
    items: ['NumPy', 'Matplotlib', 'Seaborn', 'Tkinter'],
  },
  {
    id: 'databases',
    category: 'Databases',
    items: ['MySQL', 'Relational Database Design', 'Data Integrity'],
  },
  {
    id: 'tools',
    category: 'Tools',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'PyCharm',
      'Code::Blocks',
      'MySQL Command Line Client',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hospital-management',
    title: 'Hospital Management System',
    category: 'Desktop Software & Database',
    technologies: ['Python', 'Tkinter', 'MySQL'],
    summary:
      'Developed a desktop application integrating Python, Tkinter and a MySQL relational database to manage patient registration, medical records and hospital administration.',
    details: [
      'Integrated a Tkinter graphical desktop interface with a structured MySQL backend.',
      'Implemented relational database constraints to maintain referential and record-level data integrity.',
      'Built parameterized CRUD queries for reliable patient registration, medical records, and administrative workflows.',
    ],
    image: hospitalManagementImage,
    imageAlt:
      'Isometric relational database schema visualization for Hospital Management System',
    previewType: 'image',
    githubUrl: 'https://github.com/karish-r',
    isRepoSpecific: false,
  },
  {
    id: 'graphics-editor',
    title: '2D Graphics Editor',
    category: 'Systems & Computer Graphics',
    technologies: ['C Programming'],
    summary:
      'Developed a desktop graphics editor supporting the rendering and manipulation of lines, rectangles, triangles and circles.',
    details: [
      'Implemented rendering and manipulation primitives for lines, rectangles, triangles, and circles.',
      'Applied fundamental computer graphics algorithms and 2D coordinate geometry calculations.',
      'Managed dynamic shapes and application state using structured memory management in C.',
    ],
    image: graphicsEditorImage,
    imageAlt:
      '2D coordinate grid visualization showing lines, triangles, rectangles, and circles',
    previewType: 'image',
    githubUrl: 'https://github.com/karish-r/graphics-editor1',
    isRepoSpecific: true,
  },
  {
    id: 'personal-portfolio',
    title: 'Personal E-Portfolio Website',
    category: 'Frontend Web Development',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    summary:
      'Designed and deployed a responsive portfolio website showcasing academic credentials, projects and technical skills.',
    details: [
      'Structured semantic HTML5 sections for academic records, technical proficiencies, certifications, and project showcases.',
      'Crafted responsive CSS3 layouts and smooth JavaScript navigation interactions across desktop, tablet, and mobile viewports.',
      'Prioritized accessible markup, clean typography, and straightforward contact pathways.',
    ],
    previewType: 'portfolio-wireframe',
    githubUrl: 'https://github.com/karish-r',
    isRepoSpecific: false,
  },
  {
    id: 'careerpilot',
    title: 'CareerPilot – Pathway to Career Readiness',
    category: 'Career Development & EdTech',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Lucide React'],
    summary:
      'Developed CareerPilot, a career-readiness platform that helps students evaluate their skills against career goals, identify areas to improve, build personalized learning roadmaps, explore curated resources, and track progress towards internships and placements.',
    details: [
      'Provides student profile management and a skill-gap analyzer to compare current competencies with the requirements of a selected career role.',
      'Creates personalized 3-, 6-, or 12-month learning roadmaps with structured stages, milestones, and recommended resources for each topic.',
      'Brings together curated learning resources, progress tracking, and placement preparation for technical interviews, aptitude, and communication skills.',
      'Helps students monitor completed and pending activities, review remaining skill gaps, and export printable roadmap PDFs.',
    ],
    image: careerPilotPreview,
    imageAlt: 'CareerPilot Career Explorer showing career paths and role recommendations',
    galleryImages: [
      { src: careerPilotProfile, alt: 'CareerPilot student profile and profile completion form' },
      { src: careerPilotSkillGap, alt: 'CareerPilot skill gap analyzer and overall skill match' },
      { src: careerPilotRoadmap, alt: 'CareerPilot personalized six-month AI roadmap' },
      { src: careerPilotResources, alt: 'CareerPilot learning resources library' },
    ],
    previewType: 'image',
    githubUrl: 'https://github.com/karish-r/pathway-to-career-readiness',
    isRepoSpecific: true,
    liveDemoUrl: 'https://pathway-to-career-readiness.vercel.app/',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'udemy-dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    year: '2026',
  },
  {
    id: 'ibm-data-analysis',
    title: 'Data Analysis with Python',
    issuer: 'IBM',
    year: '2026',
  },
  {
    id: 'ibm-data-viz',
    title: 'Data Visualization with Python',
    issuer: 'IBM',
    year: '2026',
  },
  {
    id: 'ibm-python-101',
    title: 'Python 101 for Data Science',
    issuer: 'IBM',
    year: '2026',
  },
];

export const ACHIEVEMENTS: string[] = [
  'Semester 1 SGPA: 9.70/10',
  'Semester 2 SGPA: 9.95/10',
  'Completed four certifications in Python, data structures, data analysis and visualization.',
  'Developed independent projects using Python, C, SQL and web technologies.',
];
