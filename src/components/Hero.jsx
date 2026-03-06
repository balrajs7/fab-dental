import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import luxuryImg from '../assets/luxury.png';

const Hero = ({ openModal }) => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary-white">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-navy/5 transform skew-x-12 translate-x-32 z-0"></div>
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary-gold/10 rounded-full blur-3xl z-0"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <div className="space-y-8">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-primary-navy/10 border border-primary-navy/20">
                            <span className="text-primary-navy font-semibold text-sm tracking-wider uppercase">Advanced Smile Care in Bangalore</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
                            Luxury Dental Care for a <span className="text-primary-gold relative">
                                Radiant Smile
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-gold/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent" />
                                </svg>
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed text-balance">
                            Experience world-class aesthetic dentistry and personalized care with our expert specialists at Fab Dental, Basaveshwaranagar.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={(e) => { e.preventDefault(); openModal(); }}
                                className="bg-primary-navy hover:bg-primary-accent text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2 group"
                            >
                                <Calendar size={20} />
                                <span>Book a Consultation</span>
                                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </button>
                            <a
                                href="#services"
                                className="bg-white border-2 border-primary-navy text-primary-navy hover:bg-gray-50 px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center"
                            >
                                Our Expertise
                            </a>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200 mt-8">
                            <div>
                                <p className="text-3xl font-bold text-primary-navy">18+</p>
                                <p className="text-sm text-gray-500 font-medium">Years Exp.</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-primary-navy">5k+</p>
                                <p className="text-sm text-gray-500 font-medium">Happy Smiles</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-primary-navy">4.9</p>
                                <p className="text-sm text-gray-500 font-medium">Google Rating</p>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image / Abstract Representation */}
                    <div className="relative">
                        <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
                            <img
                                src={luxuryImg}
                                alt="Modern Dental Clinic"
                                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/40 to-transparent"></div>
                        </div>

                        {/* Floating Card */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl glass-effect border-t border-l border-white/50 max-w-xs animate-bounce" style={{ animationDuration: '3s' }}>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 leading-tight">State-of-the-art Technology</p>
                                    <p className="text-sm text-gray-500">Laser & Digital Imaging</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
