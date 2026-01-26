import { Component } from '@angular/core';

interface Project {
    name: string;
    description: string;
    upcoming: boolean;
    technologies: string[];
    link: string;
}

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss'
})
export class ProjectsComponent {

    personalProjects : Project[] = [
        {
            name: 'Hostel/PG Management System',
            description: 'A system for managing hostel/PG management',
            upcoming: true,
            technologies: ['Angular', 'Node Js', 'Express Js', 'MongoDB', 'TypeScript'],
            link: 'https://hostel-pg-management-system.vercel.app/'
        },
        {
            name: 'Breathe X',
            description: 'A system for managing hostel/PG management',
            upcoming: false,
            technologies: ['React', 'Node Js', 'Express Js', 'MongoDB', 'TypeScript', 'opencv-python'],
            link: 'https://breathe-x.vercel.app/'
        },
        {
            name: 'E-Farm',
            description: 'E-commerce platform for buying and selling agricultural products',
            upcoming: false,
            technologies: ['Django', 'HTML', 'CSS', 'PostgreSQL'],
            link: 'https://e-farm.vercel.app/'
        },
        {
            name: 'Learning Guide',
            description: 'A learning guide for students',
            upcoming: false,
            technologies: ['HTML', 'CSS', 'JavaScript'],
            link: 'https://learning-guide.vercel.app/'
        }
    ]

}
