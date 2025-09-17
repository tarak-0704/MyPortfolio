import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', highlighted: true },
        { name: 'Next.js', highlighted: true },
        { name: 'TypeScript', highlighted: true },
        { name: 'Tailwind CSS', highlighted: true },
        { name: 'Redux' },
        { name: 'Vue.js' },
        { name: 'Gatsby' },
        { name: 'Svelte' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', highlighted: true },
        { name: 'Express.js' },
        { name: 'Python' },
        { name: 'Django' },
        { name: 'RESTful APIs' },
        { name: 'GraphQL' },
        { name: 'Ruby on Rails' },
        { name: 'Go' },
      ],
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB' }, { name: 'PostgreSQL' }, { name: 'MySQL' },
        { name: 'Redis' }, { name: 'Firebase' }, { name: 'Cassandra' },
        { name: 'DynamoDB' },
      ],
    },
    {
      title: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', highlighted: true },
        { name: 'Docker', highlighted: true },
        { name: 'Kubernetes', highlighted: true },
        { name: 'CI/CD' }, { name: 'Git Actions' }, { name: 'Serverless' },
        { name: 'Terraform' }, { name: 'Azure' },
      ],
    },
    {
      title: 'Testing & Tools',
      skills: [
        { name: 'Git' }, { name: 'Jira' }, { name: 'Figma' },
        { name: 'Jest' }, { name: 'Cypress' }, { name: 'Stripe API' },
        { name: 'Postman' }, { name: 'VS Code' }, { name: 'GitHub Copilot' },
      ],
    },
    {
      title: 'Languages & Concepts',
      skills: [
        { name: 'JavaScript' }, { name: 'HTML5' }, { name: 'CSS3' },
        { name: 'Agile Methodologies' }, { name: 'Scrum' },
        { name: 'Problem-Solving' }, { name: 'Communication' }, { name: 'Teamwork' },
      ],
    },
  ];
}
