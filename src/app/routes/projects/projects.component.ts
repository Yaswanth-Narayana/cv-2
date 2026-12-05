import { Component } from '@angular/core';

interface Project {
    name: string;
    tagline: string;
    description: string;
    upcoming: boolean;
    technologies: string[];
    link?: string;
}

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss'
})
export class ProjectsComponent {

    personalProjects: Project[] = [
        {
            name: 'Ask Me',
            tagline: 'RAG AI Assistant',
            description: 'A RAG API with SSE streaming and a dual-mode agent that combines 1024-dim Voyage AI embeddings and MongoDB Atlas Vector Search with OpenAPI auto-discovery to call live APIs. Multi-turn sessions are persisted in Redis.',
            upcoming: false,
            technologies: ['NestJS', 'Claude', 'Voyage AI', 'MongoDB Atlas Vector Search', 'Redis', 'OpenAPI']
        },
        {
            name: 'Breathe-X',
            tagline: 'Respiratory Disease Predictor',
            description: 'A ResNet50 model trained in TensorFlow on Kaggle data to 96% accuracy, with a full-stack diagnostic UI that shows real-time disease-status updates from a continuously running Python service.',
            upcoming: false,
            technologies: ['React', 'Node.js', 'MongoDB', 'TensorFlow', 'ResNet50'],
            link: 'https://breathe-x.vercel.app/'
        },
        {
            name: 'Hostel/PG Management System',
            tagline: 'Hostel & PG operations',
            description: 'A platform for hostel and PG owners to manage rooms, residents and day-to-day operations.',
            upcoming: true,
            technologies: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript'],
            link: 'https://hostel-pg-management-system.vercel.app/'
        },
        {
            name: 'E-Farm',
            tagline: 'Agri e-commerce',
            description: 'An e-commerce platform for buying and selling agricultural products.',
            upcoming: false,
            technologies: ['Django', 'HTML', 'CSS', 'PostgreSQL'],
            link: 'https://e-farm.vercel.app/'
        },
        {
            name: 'Learning Guide',
            tagline: 'Study companion',
            description: 'A learning guide for students.',
            upcoming: false,
            technologies: ['HTML', 'CSS', 'JavaScript'],
            link: 'https://learning-guide.vercel.app/'
        }
    ]

}
