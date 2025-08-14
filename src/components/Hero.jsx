import { FaLinkedin, FaGithub, FaPhone, FaEnvelope, FaDownload } from 'react-icons/fa'
import { FiAward } from 'react-icons/fi'
import image from '../assets/profile.jpg'
import resume from "../assets/Resume_D.pdf"

export default function Hero() {
    const handleResumeClick = () => {
        window.open(resume, '_blank');
    };
    return (
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="absolute inset-0 opacity-90">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12 z-10">
                <div className="md:w-2/3">
                    <div className="mb-6 flex flex-wrap items-center gap-3">
                        <span className="flex items-center px-4 py-2 bg-white rounded-full text-sm font-medium text-indigo-700 shadow-sm">
                            <FiAward className="mr-2 text-indigo-500" /> Top 10% in Java Certification
                        </span>
                        <span className="flex items-center px-4 py-2 bg-white rounded-full text-sm font-medium text-indigo-700 shadow-sm">
                            <FiAward className="mr-2 text-indigo-500" /> 8.4 CGPA
                        </span>
                        <span className="flex items-center px-4 py-2 bg-white rounded-full text-sm font-medium text-indigo-700 shadow-sm">
                            <FiAward className="mr-2 text-indigo-500" /> 2 Successful Internships
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
                        Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Debbe Nikitha</span>
                    </h1>
                    <h2 className="text-3xl md:text-4xl font-semibold text-gray-700 mb-6">
                        Full Stack Developer | <span className="text-indigo-600">Machine Learning</span> Enthusiast
                    </h2>

                    <p className="text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
                        I build <span className="font-bold text-blue-600">high-performance web applications</span> and
                        <span className="font-bold text-indigo-600"> intelligent machine learning models</span>.
                        With 2 impactful internships and multiple successful projects, I deliver clean, efficient code that solves real business problems.
                    </p>

                    <div className="flex flex-wrap gap-6 mb-10">
                        <a
                            href="#contact"
                            className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg font-medium"
                        >
                            <FaEnvelope className="text-white" /> Hire Me
                        </a>
                        <button
                            onClick={handleResumeClick}
                            download
                            className="flex items-center gap-3 bg-white border-2 border-indigo-200 hover:bg-indigo-50 text-indigo-700 px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1 text-lg font-medium"
                        >
                            <FaDownload className="text-indigo-600" /> Download Resume
                        </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                        <a href="tel:+918074610200" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition group">
                            <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition">
                                <FaPhone className="text-indigo-600 text-lg" />
                            </div>
                            <span className="font-medium">+91 8074610200</span>
                        </a>
                        <a href="mailto:debbenikitha@gmail.com" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition group">
                            <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition">
                                <FaEnvelope className="text-indigo-600 text-lg" />
                            </div>
                            <span className="font-medium">debbenikitha@gmail.com</span>
                        </a>
                        <a href="https://www.linkedin.com/in/nikitha-d-864a8a284/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition group">
                            <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition">
                                <FaLinkedin className="text-indigo-600 text-lg" />
                            </div>
                            <span className="font-medium">LinkedIn</span>
                        </a>
                        <a href="https://github.com/dnikitha1006" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition group">
                            <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition">
                                <FaGithub className="text-indigo-600 text-lg" />
                            </div>
                            <span className="font-medium">GitHub</span>
                        </a>
                    </div>
                </div>

                <div className="md:w-1/3 flex justify-center relative">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full blur-xl opacity-30 -z-10"></div>
                        <img
                            src={image} // Make sure to place your image in public folder
                            alt="Debbe Nikitha"
                            className="w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-8 border-white shadow-2xl z-10 relative transform hover:scale-105 transition duration-500"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-indigo-100 w-36 h-36 rounded-full z-0 animate-pulse"></div>
                        <div className="absolute -top-6 -left-6 bg-blue-100 w-28 h-28 rounded-full z-0 animate-pulse animation-delay-200"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}