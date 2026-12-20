import { getImage } from '../assets'

// Add your screenshots to src/assets/images/projects/ using these file names.
// Set `link` to a live URL (or leave null to hide the button).
export const projects = [
  {
    category: 'CLIENT WORK',
    title: 'Your Campus Edu',
    description:
      'Responsive education consultancy website with modern UI layouts, structured navigation and reusable components built during my internship.',
    image: getImage('projects/yourcampus.png'),
    tags: ['React', 'JavaScript', 'CSS'],
    link: 'https://yourcampusedu.com',
  },
  {
    category: 'CLIENT WORK',
    title: 'Medaac StudyAbroad',
    description:
      'Study abroad consultancy website with polished sections, responsive pages and reusable UI components tailored to project requirements.',
    image: getImage('projects/medaac.png'),
    tags: ['React', 'HTML', 'CSS'],
    link: 'https://www.medaac.com/',
  },
  {
    category: 'FULL STACK',
    title: 'E-Commerce Website',
    description:
      'Complete e-commerce web app with user registration, product listings, cart and order flow, plus an integrated payment gateway and Django ORM backend logic.',
    image: getImage('projects/ecom-home.png'),
    tags: ['Python', 'Django', 'MySQL', 'JavaScript'],
    link: null,
  },
  {
    category: 'FULL STACK',
    title: 'Student Management System',
    description:
      'Web application to manage student records — registration, course details and performance tracking — with full CRUD via Django views and models.',
    image: getImage('projects/sms-home.png'),
    tags: ['Python', 'Django', 'MySQL', 'Bootstrap'],
    link: null,
  },
]