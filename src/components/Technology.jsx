import React from 'react';
import { Microscope, Camera, Zap, ShieldCheck } from 'lucide-react';
import scannerImg from '../assets/scanner.png';
import laserImg from '../assets/laser.png';

const technologies = [
    {
        icon: <Zap className="w-6 h-6 text-white" />,
        title: "Laser Dentistry",
        description: "Minimally invasive, pain-free treatments for soft tissue procedures and teeth whitening."
    },
    {
        icon: <Camera className="w-6 h-6 text-white" />,
        title: "Digital Imaging",
        description: "High-resolution 3D scans for precise diagnostics and accurate treatment planning."
    },
    {
        icon: <Microscope className="w-6 h-6 text-white" />,
        title: "Microscopic RCT",
        description: "Enhanced magnification ensuring complete removal of infection during root canals."
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-white" />,
        title: "Advanced Sterilization",
        description: "Strict international protocols ensuring a 100% safe and hygienic environment."
    }
];

const Technology = () => {
    return (
        <section id="technology" className="py-24 bg-primary-navy text-white relative overflow-hidden">
            {/* Background Abstract Shapes */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div className="space-y-8">
                        <div>
                            <span className="text-primary-gold font-semibold text-sm tracking-widest uppercase block mb-4">Innovation & Precision</span>
                            <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
                                Advanced Technology for <span className="text-primary-gold border-b-2 border-primary-gold pb-1">Superior Care</span>
                            </h2>
                        </div>

                        <p className="text-gray-300 text-lg leading-relaxed text-balance">
                            At Fab Dental, we invest in the latest dental technology to ensure your treatments are faster, more comfortable, and exceptionally precise. Experience the future of dentistry today.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
                            {technologies.map((tech, index) => (
                                <div key={index} className="flex gap-4 items-start">
                                    <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0 border border-white/10 shadow-lg">
                                        {tech.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif font-bold mb-2 text-primary-gold">{tech.title}</h3>
                                        <p className="text-white leading-relaxed text-sm">{tech.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        {/* Image Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-12">
                                <img
                                    src={scannerImg}
                                    alt="Dental Technology"
                                    className="rounded-2xl shadow-xl w-full h-64 object-cover"
                                />
                                <div className="bg-primary-gold/20 backdrop-blur-md rounded-2xl p-6 border border-primary-gold/30 flex items-center gap-4">
                                    <div className="text-4xl font-bold text-primary-gold">3D</div>
                                    <div className="text-sm text-gray-200 font-medium">Precision<br />Scanning</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-center">
                                    <Zap className="w-8 h-8 text-primary-gold mx-auto mb-3" />
                                    <div className="text-lg font-bold text-white mb-1">Painless</div>
                                    <div className="text-sm text-gray-400">Laser Treatments</div>
                                </div>
                                <img
                                    src={laserImg}
                                    alt="Modern Dental Operatory"
                                    className="rounded-2xl shadow-xl w-full h-80 object-cover"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Technology;
