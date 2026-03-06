import React from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        name: "Aarav K.",
        review: "Dr. Prashanth is amazing! My daughter was terrified of the dentist, but his gentle approach made her so comfortable. The clinic feels like a luxury hotel.",
        rating: 5,
        treatment: "Pediatric Care"
    },
    {
        name: "Sneha R.",
        review: "I came to Dr. Vengaiarasi for a smile makeover before my wedding. The results are phenomenal! The 3D scanning technology and attention to detail are top-notch.",
        rating: 5,
        treatment: "Smile Makeover"
    },
    {
        name: "Vikram M.",
        review: "Had a painless microscopic RCT here. I was amazed at the precision and the advanced equipment they use. Highly recommend Fab Dental to everyone in Basaveshwaranagar.",
        rating: 5,
        treatment: "Microscopic RCT"
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background Decorative Pattern */}
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <span className="text-primary-navy font-semibold text-sm tracking-widest uppercase">Patient Stories</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-navy font-serif">
                        Smiles We've <span className="text-primary-gold">Transformed</span>
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Don't just take our word for it. Read what our patients have to say about their experience at Fab Dental.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col relative"
                        >
                            <Quote className="absolute top-8 right-8 w-12 h-12 text-primary-gold/10 pointer-events-none" />

                            <div className="flex text-primary-gold mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-current" />
                                ))}
                            </div>

                            <p className="text-gray-700 leading-relaxed text-lg italic mb-8 flex-grow">
                                "{testimonial.review}"
                            </p>

                            <div className="border-t border-gray-100 pt-6 mt-auto">
                                <p className="font-bold text-primary-navy font-serif text-xl">{testimonial.name}</p>
                                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{testimonial.treatment}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md border border-gray-100">
                        <span className="text-primary-navy font-semibold">96% Positive Feedback</span>
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                        <span className="text-gray-500 text-sm">Based on Practo Data</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
