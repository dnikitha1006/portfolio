import { useState, useEffect } from 'react'

export default function Skills() {
    const [animated, setAnimated] = useState(false)

    useEffect(() => {
        setAnimated(true)
    }, [])

    const technicalSkills = [
        { name: 'Java', level: 90, projects: 8, icon: '☕' },
        { name: 'SQL', level: 85, projects: 6, icon: '🗃️' },
        { name: 'Data Structures', level: 80, projects: 5, icon: '🧩' },
        { name: 'HTML/CSS', level: 85, projects: 7, icon: '🖥️' },
        { name: 'JavaScript', level: 75, projects: 4, icon: '⚡' },
    ]

    const softSkills = [
        { name: 'Communication', description: 'Clear technical documentation and presentations' },
        { name: 'Time Management', description: 'Consistently deliver projects before deadlines' },
        { name: 'Leadership', description: 'Led 3 team projects with 100% completion rate' },
        { name: 'Problem Solving', description: 'Solved 15+ complex coding challenges on LeetCode' },
    ]

    return (
        <section className="mb-16">
            <h2 className="section-title">My Developer Toolkit</h2>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="highlight-card p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <span className="text-indigo-500">🛠️</span> Technical Expertise
                    </h3>
                    <div className="space-y-5">
                        {technicalSkills.map((skill, index) => (
                            <div key={index}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-medium flex items-center gap-2">
                                        {skill.icon} {skill.name}
                                        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                                            {skill.projects}+ projects
                                        </span>
                                    </span>
                                    <span className="text-gray-600">{skill.level}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div
                                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2.5 rounded-full skill-bar-fill"
                                        style={{ width: animated ? `${skill.level}%` : '0%' }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="highlight-card p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <span className="text-indigo-500">🌟</span> Professional Strengths
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        {softSkills.map((skill, index) => (
                            <div
                                key={index}
                                className="p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition cursor-help group relative"
                                title={skill.description}
                            >
                                <div className="font-medium text-indigo-700">{skill.name}</div>
                                <div className="absolute opacity-0 group-hover:opacity-100 bg-white p-3 rounded-lg shadow-lg text-sm w-64 z-10 transition-all duration-300 bottom-full mb-2 left-1/2 transform -translate-x-1/2">
                                    {skill.description}
                                    <div className="absolute w-4 h-4 bg-white transform rotate-45 -bottom-1 left-1/2 -ml-2"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="highlight-card p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <h3 className="text-xl font-bold mb-3">Why Choose Me?</h3>
                <ul className="space-y-2">
                    <li className="flex items-start">
                        <span className="mr-2">✅</span>
                        <span>Proven track record with 2 successful internships and 5+ projects</span>
                    </li>
                    <li className="flex items-start">
                        <span className="mr-2">✅</span>
                        <span>Strong academic background with 8.4 CGPA in Computer Science</span>
                    </li>
                    <li className="flex items-start">
                        <span className="mr-2">✅</span>
                        <span>Quick learner with certifications in Java, SQL, and Machine Learning</span>
                    </li>
                </ul>
            </div>
        </section>
    )
}