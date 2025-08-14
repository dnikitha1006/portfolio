export default function Certifications() {
    const certifications = [
        {
            name: 'Java Programming',
            issuer: 'Great Learning',
            date: '2023',
            skills: ['OOP', 'Collections', 'Multithreading'],
            verification: '#'
        },
        {
            name: 'HTML and CSS',
            issuer: 'Coding Ninjas',
            date: '2022',
            skills: ['Responsive Design', 'CSS Grid', 'Animations'],
            verification: '#'
        },
        {
            name: 'SQL Certification',
            issuer: 'Great Learning',
            date: '2023',
            skills: ['Query Optimization', 'Joins', 'Indexing'],
            verification: '#'
        },
        {
            name: 'Python Fundamentals',
            issuer: 'Great Learning',
            date: '2022',
            skills: ['Pandas', 'NumPy', 'Data Analysis'],
            verification: '#'
        }
    ]

    return (
        <section className="mb-16">
            <h2 className="section-title">Certifications & Skills Validation</h2>

            <div className="grid md:grid-cols-2 gap-6">
                {certifications.map((cert, index) => (
                    <div key={index} className="highlight-card p-6 flex flex-col h-full">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-gray-800">{cert.name}</h3>
                            <span className="text-sm bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                                {cert.date}
                            </span>
                        </div>

                        <p className="text-indigo-600 font-medium mb-4">{cert.issuer}</p>

                        <div className="mb-4">
                            <h4 className="text-sm font-bold text-gray-700 mb-2">Skills Demonstrated:</h4>
                            <div className="flex flex-wrap gap-2">
                                {cert.skills.map((skill, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-auto">
                            <a
                                href={cert.verification}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium inline-flex items-center"
                            >
                                View Credential ↗
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}