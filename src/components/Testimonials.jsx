import { FaQuoteLeft } from 'react-icons/fa'

export default function Testimonials() {
    const testimonials = [
        {
            quote: "Debbe Nikitha demonstrated exceptional problem-solving skills during her internship. Her Java implementation improved our application performance by 15%.",
            author: "Next24tech Team Lead",
            role: "Java Development Supervisor"
        },
        {
            quote: "The web interfaces Debbe created were not just functional but truly user-friendly. She has a keen eye for UX design principles.",
            author: "Prodigy InfoTech Manager",
            role: "Web Development Mentor"
        }
    ]

    return (
        <section className="mb-16">
            <h2 className="section-title">What Colleagues Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="highlight-card p-8 relative">
                        <FaQuoteLeft className="text-blue-200 text-4xl absolute top-6 left-6" />
                        <p className="text-gray-700 text-lg mb-6 pl-10">{testimonial.quote}</p>
                        <div className="pl-10">
                            <p className="font-bold text-gray-900">{testimonial.author}</p>
                            <p className="text-indigo-600">{testimonial.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}