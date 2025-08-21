import { FaLinkedin, FaGithub, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

export default function Contact() {
    return (
        <section id="contact">
            <h2 className="section-title">Let's Work Together</h2>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="highlight-card p-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Get In Touch</h3>

                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="mt-1 text-indigo-500">
                                <FaEnvelope className="text-xl" />
                            </div>
                            <div>
                                <h4 className="font-medium text-gray-700">Email</h4>
                                <a href="mailto:dnikitha1006@gmail.com" className="text-gray-600 hover:text-indigo-600">
                                    dnikitha1006@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="mt-1 text-indigo-500">
                                <FaPhone className="text-xl" />
                            </div>
                            <div>
                                <h4 className="font-medium text-gray-700">Phone</h4>
                                <a href="tel:+918074610200" className="text-gray-600 hover:text-indigo-600">
                                    +91 8074610200
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="mt-1 text-indigo-500">
                                <FaLinkedin className="text-xl" />
                            </div>
                            <div>
                                <h4 className="font-medium text-gray-700">LinkedIn</h4>
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-600 hover:text-indigo-600"
                                >
                                    linkedin.com/in/debbenikitha
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="mt-1 text-indigo-500">
                                <FaGithub className="text-xl" />
                            </div>
                            <div>
                                <h4 className="font-medium text-gray-700">GitHub</h4>
                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-600 hover:text-indigo-600"
                                >
                                    github.com/debbenikitha
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="mt-1 text-indigo-500">
                                <FaMapMarkerAlt className="text-xl" />
                            </div>
                            <div>
                                <h4 className="font-medium text-gray-700">Location</h4>
                                <p className="text-gray-600">Open to opportunities in India or remote</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="highlight-card p-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                    <h3 className="text-xl font-bold mb-6">Ready to Hire a Rising Star?</h3>
                    <p className="mb-6">
                        I'm currently available for full-time opportunities and would love to contribute to your team's success. Let's discuss how I can add value to your organization.
                    </p>

                    <div className="space-y-4">
                        <a
                            href="mailto:dnikitha1006@gmail.com"
                            className="inline-block w-full text-center bg-white text-indigo-600 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition"
                        >
                            Email Me Now
                        </a>
                        <a
                            href="tel:+918074610200"
                            className="inline-block w-full text-center bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-lg hover:bg-white hover:text-indigo-600 transition"
                        >
                            Schedule a Call
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
