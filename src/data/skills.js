const icon = (name, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`

// Shown in the scrolling "Technical Repertoire" marquee
export const marqueeSkills = [
  { name: 'Python', icon: icon('python') },
  { name: 'Django', icon: icon('django', 'plain') },
  { name: 'HTML5', icon: icon('html5') },
  { name: 'CSS3', icon: icon('css3') },
  { name: 'JavaScript', icon: icon('javascript') },
  { name: 'React.js', icon: icon('react') },
  { name: 'MySQL', icon: icon('mysql') },
  { name: 'Bootstrap', icon: icon('bootstrap') },
  { name: 'Git', icon: icon('git') },
  { name: 'GitHub', icon: icon('github') },
]

// Shown in the "Explore All Skills" panel
export const skillGroups = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5', icon: icon('html5') },
      { name: 'CSS3', icon: icon('css3') },
      { name: 'JavaScript', icon: icon('javascript') },
      { name: 'React.js', icon: icon('react') },
      { name: 'Bootstrap', icon: icon('bootstrap') },
    ],
  },
  {
    title: 'Backend & Database',
    skills: [
      { name: 'Python', icon: icon('python') },
      { name: 'Django', icon: icon('django', 'plain') },
      { name: 'Django ORM', icon: icon('django', 'plain') },
      { name: 'MySQL', icon: icon('mysql') },
    ],
  },
  {
    title: 'Tools & Workflow',
    skills: [
      { name: 'Git', icon: icon('git') },
      { name: 'GitHub', icon: icon('github') },
      { name: 'VS Code', icon: icon('vscode') },
    ],
  },
]

export const softSkills = ['Communication', 'Teamwork', 'Time Management', 'Problem Solving']

export const manifesto = ['BUILDING', 'LEARNING', 'EXPERIMENTING']
