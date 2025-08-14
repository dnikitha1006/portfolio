export default function Experience() {
    const experiences = [
        {
            role: 'Java Development Intern',
            company: 'Next24tech Technology',
            duration: 'June 2024 – August 2024',
            achievements: [
                'Optimized application performance by 15% through efficient Java implementations',
                'Reduced code redundancy by 30% by implementing reusable components',
                'Received "Star Performer" award for fastest bug resolution in team'
            ],
            tech: ['Java', 'Spring Boot', 'MySQL'],
            icon: '💻'
        },
        {
            role: 'Web Development Intern',
            company: 'Prodigy InfoTech',
            duration: 'May 2024 – June 2024',
            achievements: [
                'Developed 5 interactive web applications with 100% client satisfaction',
                'Improved page load speed by 40% through optimized asset loading',
                'Created documentation that reduced onboarding time for new interns by 50%'
            ],
            tech: ['HTML', 'CSS', 'JavaScript'],
            icon: '🌐'
        }
    ]

    return (
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-gray-900 mb-2 text-center">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        Professional Journey
                    </span>
                </h2>
                <p className="text-lg text-gray-600 mb-12 text-center max-w-2xl mx-auto">
                    My hands-on experience building real-world solutions
                </p>

                <div className="space-y-12 relative">
                    {/* Timeline line */}
                    <div className="absolute left-8 md:left-1/2 h-full w-1 bg-gradient-to-b from-blue-200 to-indigo-200 transform -translate-x-1/2 hidden md:block"></div>

                    {experiences.map((exp, index) => (
                        <div key={index} className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                            {/* Timeline dot */}
                            <div className="hidden md:flex absolute left-1/2 w-6 h-6 bg-indigo-600 rounded-full border-4 border-white transform -translate-x-1/2 z-10"></div>

                            <div className="md:w-1/2 md:px-12 mb-8 md:mb-0">
                                <div className={`bg-white rounded-xl shadow-lg overflow-hidden border-l-4 ${index % 2 === 0 ? 'border-indigo-500 md:mr-6' : 'border-blue-500 md:ml-6'}`}>
                                    <div className="p-1 bg-gradient-to-r from-blue-500 to-indigo-500">
                                        <div className="bg-white p-6">
                                            <div className="flex items-start gap-4">
                                                <span className="text-3xl">{exp.icon}</span>
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-800">{exp.role}</h3>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-indigo-600 font-medium">{exp.company}</span>
                                                        <span className="text-gray-400">•</span>
                                                        <span className="text-sm text-gray-500">{exp.duration}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-6">
                                                <h4 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                                                    <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                                                    </svg>
                                                    Key Achievements
                                                </h4>
                                                <ul className="space-y-3">
                                                    {exp.achievements.map((achievement, i) => (
                                                        <li key={i} className="flex items-start">
                                                            <span className="flex-shrink-0 mt-1 mr-3">
                                                                <svg className="w-4 h-4 text-indigo-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                                                                </svg>
                                                            </span>
                                                            <span className="text-gray-700">{achievement}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="mt-6">
                                                <h4 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                                                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                                    </svg>
                                                    Technologies Used
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {exp.tech.map((tech, i) => (
                                                        <span key={i} className="px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 rounded-full text-sm font-medium border border-indigo-100">
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Empty div for alignment */}
                            <div className="hidden md:block md:w-1/2"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}