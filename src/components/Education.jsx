export default function Education() {
    const education = [
        {
            degree: 'Bachelor of Technology in Computer Science and Engineering',
            institution: 'Sree Vidyanikethan Engineering College',
            duration: '2021 - 2025',
            score: 'CGPA: 8.4'
        },
        {
            degree: 'Intermediate',
            institution: 'Sri Chaitanya College of Education',
            duration: '2019 - 2021',
            score: 'CGPA: 8.92'
        },
        {
            degree: 'Central Board of Secondary Education',
            institution: 'Kendriya Vidyalaya',
            duration: '2018 - 2019',
            score: 'Marks: 508/600'
        }
    ]

    return (
        <section className="mb-16">
            <h2 className="section-title">Education</h2>
            <div className="space-y-6">
                {education.map((edu, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                        <h3 className="text-xl font-bold text-gray-800">{edu.degree}</h3>
                        <p className="text-gray-600 mt-1">{edu.institution}</p>
                        <div className="flex justify-between mt-4">
                            <span className="text-indigo-600 font-medium">{edu.duration}</span>
                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
                                {edu.score}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}