export interface Project {
  title: string
  description: string
  tech: string[]
  github: string
  live: string
  color: string
  image: string
  category: string
  featured: boolean
}

export const projects: Project[] = [
  {
    title: 'Archiva Event Website',
    description: 'Event management platform with web scraping capabilities built with Django and Next.js. Features real-time data extraction and event analytics.',
    tech: ['Django', 'Next.js', 'Web Scraping', 'PostgreSQL'],
    github: 'https://github.com/syedtayab321',
    live: 'https://archiva.apache.org/',
    color: 'from-blue-600 to-cyan-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Web Development',
    featured: true
  },
  {
    title: 'ArtLeap Mobile App',
    description: 'Cross-platform mobile app built with Flutter and Node.js, deployed on AWS. Includes real-time chat and art marketplace features.',
    tech: ['Flutter', 'Node.js', 'Express', 'AWS', 'MongoDB'],
    github: 'https://github.com/syedtayab321',
    live: 'https://apps.apple.com/us/app/artleap-by-lightricks/id1503066339',
    color: 'from-purple-600 to-pink-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Mobile Development',
    featured: true
  },
  {
    title: 'Pinnup Document Sharing',
    description: 'Document sharing and mailing platform using Next.js and Django with real-time notifications and secure file encryption.',
    tech: ['Next.js', 'Django', 'PostgreSQL', 'Redis'],
    github: 'https://github.com/syedtayab321',
    live: '#',
    color: 'from-green-600 to-teal-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Web Development',
    featured: false
  },
  {
    title: 'Portal360 ERP System',
    description: 'Enterprise ERP system with Next.js frontend and NestJS backend. Includes inventory, HR, and financial management modules.',
    tech: ['Next.js', 'NestJS', 'TypeORM', 'PostgreSQL'],
    github: 'https://github.com/syedtayab321',
    live: 'https://portal360.ai/',
    color: 'from-orange-600 to-red-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Enterprise',
    featured: true
  },
  {
    title: 'RapidStart ERP System',
    description: 'ERP solution built with React and Django for small businesses. Features automated workflows and real-time dashboards.',
    tech: ['React', 'Django', 'Django REST', 'PostgreSQL'],
    github: 'https://github.com/syedtayab321',
    live: 'https://rapidstart.net/',
    color: 'from-indigo-600 to-purple-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Enterprise',
    featured: false
  },
  {
    title: 'QuickFood Mobile App',
    description: 'Food delivery app similar to Food Panda with Flutter and Django. Includes live order tracking and payment integration.',
    tech: ['Flutter', 'Django', 'WebSockets', 'Redis'],
    github: 'https://github.com/syedtayab321',
    live: '#',
    color: 'from-red-600 to-yellow-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Mobile Development',
    featured: true
  },
  {
    title: 'VPN Kashmir Mobile App',
    description: 'VPN service mobile app with Flutter frontend and Laravel backend. Supports multiple protocols and secure tunneling.',
    tech: ['Flutter', 'Laravel', 'OpenVPN', 'MySQL'],
    github: 'https://github.com/syedtayab321',
    live: 'https://play.google.com/store/apps/details?id=com.touqeershakir.vpnkashmir&hl=en',
    color: 'from-emerald-600 to-green-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Mobile Development',
    featured: false
  },
  {
    title: 'Mecarvi Prints',
    description: 'Printing service platform with Laravel backend and React frontend. Includes design tools and order management.',
    tech: ['Laravel', 'React', 'MySQL', 'Redis'],
    github: 'https://github.com/syedtayab321',
    live: 'https://mecarviprinting.com/',
    color: 'from-pink-600 to-rose-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Web Development',
    featured: false
  },
  {
    title: 'DriveUni University Bus App',
    description: 'University bus tracking app with Flutter, Django, and Map integration. Real-time location tracking and arrival predictions.',
    tech: ['Flutter', 'Django', 'Map APIs', 'WebSockets'],
    github: 'https://github.com/syedtayab321',
    live: '#',
    color: 'from-cyan-600 to-blue-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'Mobile Development',
    featured: false
  },
  {
    title: 'Feedback Analysis Web App',
    description: 'Sentiment analysis web app with React and Flask API using AI. Provides real-time feedback categorization and insights.',
    tech: ['React', 'Flask', 'Python', 'AI/ML', 'NLP'],
    github: 'https://github.com/syedtayab321',
    live: '#',
    color: 'from-violet-600 to-purple-600',
    image: 'https://www.tmap.net/wp-content/uploads/sites/17/2025/06/5.1.1.png',
    category: 'AI/ML',
    featured: true
  }
]