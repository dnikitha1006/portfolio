export default function Projects() {
    const projects = [
        {
            title: 'PoliceFileHub',
            description: 'Revolutionized police report filing with a 40% reduction in processing time through digital transformation.',
            details: [
                'Designed intuitive UI that reduced training time by 30% for officers',
                'Implemented secure data collection with XAMPP backend',
                'Streamlined case management workflow for better accountability'
            ],
            tech: ['HTML', 'CSS', 'JavaScript'],
            image: '/src/assets/project1.jpg',
            results: "Deployed in test environment with positive user feedback"
        },
        {
            title: 'Accident Severity Predictor',
            description: 'ML model with 87% accuracy in predicting accident severity, helping emergency services prioritize responses.',
            details: [
                'Cleaned and analyzed 200,000+ UK accident records',
                'Identified top 6 predictors through feature engineering',
                'Built web visualization for hotspot identification'
            ],
            tech: ['Python', 'Machine Learning', 'Data Analysis'],
            image: '/src/assets/project2.jpg',
            results: "Potential to reduce emergency response time by 20%"
        }
    ]

    return (
        <section className="mb-16">
            <h2 className="section-title">Impactful Projects</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <div key={index} className="highlight-card overflow-hidden">
                        <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover opacity-90"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                            <p className="text-gray-600 mb-4">{project.description}</p>

                            <div className="mb-4">
                                <h4 className="font-medium text-gray-700 mb-2">Key Achievements:</h4>
                                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                                    {project.details.map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                                <p className="text-sm font-medium text-blue-700">🚀 {project.results}</p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}