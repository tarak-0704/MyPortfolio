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
        { name: 'Angular', highlighted: true },
        { name: 'Bootstrap', highlighted: true },
        { name: 'HTML' },
        { name: 'CSS' }
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Java SpringBoot', highlighted: true },
        { name: 'RESTful APIs' }
      ],
    },
    {
      title: 'Testing & Tools',
      skills: [
        { name: 'MySQL', highlighted: true }, { name: 'Git' }, { name: 'Github' }, { name: 'Figma' },
        { name: 'Postman' }, { name: 'VS Code' }
      ],
    },
    {
      title: 'Languages & Concepts',
      skills: [
        { name: 'JavaScript' }, { name: 'JAVA' }
      ],
    },
  ];
}
