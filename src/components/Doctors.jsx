import React from 'react';
import { Linkedin, Instagram } from 'lucide-react';
import maleImg from '../assets/male.png';
import femaleImg from '../assets/female.png';

const doctors = [
    {
        name: "Dr. Prashanth S",
        role: "Pediatric Dentist & Implantologist",
        experience: "18+ Years Experience",
        image: maleImg,
        bio: "Renowned expert in Pediatric Dentistry and advanced Implant Prosthodontics, dedicated to creating perfect smiles with precision.",
    },
    {
        name: "Dr. S. Vengaiarasi",
        role: "Aesthetic Dentist",
        experience: "Smile Makeover Specialist",
        image: femaleImg,
        bio: "Specializing in cosmetic transformations, veneers, and digital smile designing to elevate your dental aesthetics.",
    }
];

const Doctors = () => {
    return (
        <section id="doctors" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-primary-navy font-semibold text-sm tracking-widest uppercase">Meet Our Experts</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary-navy font-serif mt-4">
                            Leadership in <span className="text-primary-gold">Dental Care</span>
                        </h2>
                    </div>
                    <button className="text-primary-navy font-semibold hover:text-primary-gold transition-colors flex items-center gap-2 border-b-2 border-primary-navy hover:border-primary-gold pb-1">
                        View All Staff
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {doctors.map((doctor, index) => (
                        <div key={index} className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500">
                            <div className="aspect-[4/3] w-full relative">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-navy via-primary-navy/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-300"></div>

                                <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-primary-gold font-medium mb-1 tracking-wide uppercase text-sm">{doctor.role}</p>
                                            <h3 className="text-3xl font-bold text-white mb-2 font-serif">{doctor.name}</h3>
                                            <p className="text-gray-300 font-medium mb-4">{doctor.experience}</p>
                                        </div>
                                        <div className="flex gap-3 pb-4">
                                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary-gold transition-colors">
                                                <Linkedin size={18} />
                                            </a>
                                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary-gold transition-colors">
                                                <Instagram size={18} />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="h-0 overflow-hidden group-hover:h-20 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                                        <p className="text-gray-300 pt-3 border-t border-white/20 line-clamp-2">
                                            {doctor.bio}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Doctors;
