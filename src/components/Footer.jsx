import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary-navy text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Col */}
                    <div className="space-y-6">
                        <span className="font-serif text-3xl font-bold">
                            Fab <span className="text-primary-gold">Dental</span>
                        </span>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            Premium dental care in Basaveshwaranagar, Bangalore. Elevating your smile with advanced aesthetic and pediatric dentistry.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary-gold transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 font-serif">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><a href="#home" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-gold outline-none rounded-full"></span>Home</a></li>
                            <li><a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-gold outline-none rounded-full"></span>Our Expertise</a></li>
                            <li><a href="#technology" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-gold outline-none rounded-full"></span>Advanced Tech</a></li>
                            <li><a href="#doctors" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-gold outline-none rounded-full"></span>Our Doctors</a></li>
                            <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-gold outline-none rounded-full"></span>Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Services Col */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 font-serif">Our Expertise</h4>
                        <ul className="space-y-3">
                            <li className="text-gray-400 text-sm">Pediatric Dentistry</li>
                            <li className="text-gray-400 text-sm">Aesthetic Dentistry</li>
                            <li className="text-gray-400 text-sm">Implant Prosthodontics</li>
                            <li className="text-gray-400 text-sm">Smile Makeovers</li>
                            <li className="text-gray-400 text-sm">Laser Teeth Whitening</li>
                        </ul>
                    </div>

                    {/* Newsletter Col */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 font-serif">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-4">
                            Subscribe for updates on dental care tips and special offers.
                        </p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl focus:outline-none focus:border-primary-gold text-sm text-white transition-colors"
                            />
                            <button className="bg-primary-gold hover:bg-yellow-500 text-primary-navy font-bold px-4 py-3 rounded-xl text-sm transition-colors shadow-lg">
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Fab Dental. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                        Carefully crafted with <Heart size={14} className="text-primary-gold fill-current" /> in Bangalore
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
