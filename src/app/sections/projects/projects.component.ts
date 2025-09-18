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
      githubUrl: 'https://github.com/tarak-0704/MyPortfolio',
      featured: true
    },
    {
      title: 'Argument Simulator',
      description: '',
      technologies: [
        { name: 'Angular', highlighted: true },
        { name: 'TypeScript', highlighted: true },
        { name: 'Bootstrap', highlighted: true },
        { name: 'Firebase', highlighted: true },
        { name: 'HTML5' },
        { name: 'CSS3' }
      ],
      githubUrl: 'https://github.com/tarak-0704/Argument-Simulator',
      featured: true
    },
    {
      title: 'Book Store App(Only Backend)',
      description: '',
      technologies: [
        { name: 'Springboot', highlighted: true },
        { name: 'MySQl', highlighted: true },
        { name: 'Postman' },
        { name: 'JAVA' }
      ],
      githubUrl: 'https://github.com/tarak-0704/Book-Store',
      featured: true
    }
  ];

  get featuredProjects() {
    return this.projects.filter(project => project.featured);
  }
}
