import React from 'react';
import { Stethoscope, Smile, Aperture, ActivitySquare } from 'lucide-react';

const services = [
    {
        icon: <Smile className="w-8 h-8 text-primary-gold" />,
        title: 'Aesthetic Dentistry',
        description: 'Transform your smile with veneers, composite bonding, and advanced laser teeth whitening.',
    },
    {
        icon: <Aperture className="w-8 h-8 text-primary-gold" />,
        title: 'Implant Prosthodontics',
        description: 'Permanent, natural-looking tooth replacements to restore function and confidence.',
    },
    {
        icon: <ActivitySquare className="w-8 h-8 text-primary-gold" />,
        title: 'Root Canal Treatment (RCT)',
        description: 'Painless microscopic root canal treatments preserving your natural teeth.',
    },
    {
        icon: <Stethoscope className="w-8 h-8 text-primary-gold" />,
        title: 'Pediatric Dentistry',
        description: 'Specialized, gentle dental care for infants, children, and adolescents.',
    },
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/clean-textile.png')] opacity-20 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <span className="text-primary-navy font-semibold text-sm tracking-widest uppercase">Our Specialities</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-navy font-serif">
                        World-Class <span className="text-primary-gold">Dental Expertise</span>
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Comprehensive, precision-driven treatments tailored to your unique oral health needs in a luxurious setting.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100"
                        >
                            <div className="w-16 h-16 bg-primary-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-gold transition-colors duration-300">
                                <div className="group-hover:text-white transition-colors duration-300">
                                    {service.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-primary-navy mb-3">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {service.description}
                            </p>

                            <div className="pt-6 mt-6 border-t border-gray-100 flex items-center text-primary-navy font-medium group-hover:text-primary-gold cursor-pointer transition-colors">
                                <span>Learn more</span>
                                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
