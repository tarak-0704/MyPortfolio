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
      degree: 'Bachelor of Technology',
      institution: 'GIET Engineering College',
      duration: '2022-2026',
      description: '',
      icon: 'Graduation',
      grade: '7.2/10 CGPA'
    },
    {
      degree: 'Intermediate(MPC)',
      institution: 'Sri Aditya Junior College',
      duration: '2020-2022',
      description: '',
      icon: 'School',
      grade: '75%'
    },
    {
      degree: 'SSC - 10th Class',
      institution: 'Keshava Reddy School',
      duration: '2019-2020',
      description: '',
      icon: 'school',
      grade: '10/10 CGPA'
    }
  ];

  constructor() { }
}
