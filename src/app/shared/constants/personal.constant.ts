export const RESUME = 'https://drive.google.com/file/d/1lZHb_3-c5KySvdokk4LSqrsl6eBkwlep/view?usp=sharing'

export const EDUCATION = [
    {
        institution: "Vignan Institute of Information Technology, Visakhapatnam",
        degree: 'Bachelor of Technology',
        specification : 'Computer Science & Engineering',
        grade : '8.7',
        completionYear : '2024'
    }, {
        institution: "Sri Gayathri Jr College",
        degree: 'Intermediate',
        specification : 'MPC',
        grade : '9.3',
        completionYear : '2020'

    }, {
        institution: "Chalapathi Public School",
        degree: 'Matriculation',
        specification : '',
        grade : '9.7',
        completionYear : '2018'
    }
]

export const EXPERIENCE = [
    { 
        company : 'InnCircles Pvt Ltd',
        position : 'Product Developer (Full Stack)',
        location : 'Hyderabad, India',
        startDate : new Date('05/02/2024'),
        description : 'Worked on various projects related to web development, mobile applications, and backend services.',
        projects : [{
            name : 'InnCircles CRM',
            key : 'inn-crm'
        },{
            name : 'InnCircles Connect',
            key : 'inn-connect'
        }, {
            name : 'InnCircles Homes',
            key : 'inn-homes'
        }, {
            name : 'InnCircles Arena',
            key : 'inn-arena'
        }, {
            name : 'Control Centre',
            key : 'inn-control-centre'
        }]
    }, {
        company : 'InnCircles Pvt Ltd',
        position : 'Product Developer Intern',
        location : 'Hyderabad, India',
        startDate : new Date('08/21/2023'),
        endDate : new Date('05/01/2024'),
        description : 'Worked on various projects related to web development, backend services.',
        projects : [{
            name : 'InnCircles CRM',
            key : 'inn-crm'
        }]
    }, {
        company : 'MetaComic Pvt Ltd',
        position : 'Full Stack Developer Intern',
        location : 'Visakhapatnam, India',
        startDate : new Date('05/01/2023'),
        endDate : new Date('07/21/2023'),
        description : 'Worked on projects related to web development.',
        projects : [{
            name : 'RestoBar-B',
            key : 'meta-resto'
        }]
    }
]

export const SKILLS = [
    'JavaScript', 'TypeScript', 'Python', 'SQL',
    'Angular', 'React',
    'Node.js', 'NestJS', 'Express.js', 'gRPC', 'SSE',
    'MongoDB', 'Redis', 'NATS JetStream', 'BullMQ',
    'AWS (Lambda, SAM, CodeBuild, SQS, SNS)', 'Terraform', 'Docker', 'CI/CD',
    'RAG', 'Claude API', 'Mocha, Chai'
]
