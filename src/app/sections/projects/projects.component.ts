import { Component } from '@angular/core';

interface Technology {
  name: string;
  highlighted?: boolean;
}

interface Project {
  title: string;
  description: string;
  technologies: Technology[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured?: boolean;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {

  projects: Project[] = [
    {
      title: 'Portfolio Website',
      description: 'A modern portfolio website built with Angular and Bootstrap to showcase my projects and skills.',
      technologies: [
        { name: 'Angular', highlighted: true },
        { name: 'TypeScript', highlighted: true },
        { name: 'Bootstrap', highlighted: true },
        { name: 'HTML5' },
        { name: 'CSS3' }
      ],
      githubUrl: 'https://github.com/yourusername/portfolio',
      liveUrl: 'https://yourportfolio.com',
      featured: true
    },
    {
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce platform with user authentication, product catalog, and payment integration.',
      technologies: [
        { name: 'React', highlighted: true },
        { name: 'Node.js', highlighted: true },
        { name: 'Express' },
        { name: 'MongoDB' },
        { name: 'Stripe' }
      ],
      githubUrl: 'https://github.com/yourusername/ecommerce',
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates and team collaboration features.',
      technologies: [
        { name: 'Vue.js', highlighted: true },
        { name: 'Firebase', highlighted: true },
        { name: 'Vuex' },
        { name: 'Vuetify' }
      ],
      githubUrl: 'https://github.com/yourusername/task-manager',
      liveUrl: 'https://taskmanager.yourportfolio.com',
      featured: true
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather information dashboard with 5-day forecast and location-based weather data.',
      technologies: [
        { name: 'React', highlighted: true },
        { name: 'OpenWeather API' },
        { name: 'Chart.js' },
        { name: 'Geolocation API' }
      ],
      githubUrl: 'https://github.com/yourusername/weather-dashboard',
      liveUrl: 'https://weather.yourportfolio.com'
    }
  ];

  get featuredProjects() {
    return this.projects.filter(project => project.featured);
  }
}
