import { Component } from '@angular/core';

interface Education {
  degree: string;
  institution: string;
  duration: string;
  description: string;
  icon: string;
  grade?: string;
}

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {
  educationList: Education[] = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'National Institute of Technology, Karnataka',
      duration: '2020 - 2023',
      description: 'Specialized in Artificial Intelligence and Machine Learning. Completed coursework in Advanced Algorithms, Data Science, and Cloud Computing.',
      icon: 'school',
      grade: '9.2/10 CGPA'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'University of Delhi',
      duration: '2017 - 2020',
      description: 'Focused on core computer science concepts including Data Structures, Algorithms, and Software Engineering.',
      icon: 'school',
      grade: '85%'
    },
    {
      degree: 'Higher Secondary (12th)',
      institution: 'Kendriya Vidyalaya',
      duration: '2016 - 2017',
      description: 'Science Stream with Computer Science as an additional subject.',
      icon: 'school',
      grade: '92%'
    }
  ];

  constructor() { }
}
