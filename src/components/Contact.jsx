import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Star } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: 'Select Service'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, phone, service } = formData;

        const text = `Hi Fab Dental, I want to book a consultation.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Service:* ${service !== 'Select Service' ? service : 'Not specified'}`;
        const encodedText = encodeURIComponent(text);

        window.open(`https://wa.me/916361715396?text=${encodedText}`, '_blank');
    };
    return (
        <section id="contact" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <span className="text-primary-navy font-semibold text-sm tracking-widest uppercase">Get in Touch</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary-navy font-serif">
                        Visit <span className="text-primary-gold">Fab Dental</span>
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Ready to transform your smile? Schedule an appointment today and experience the pinnacle of dental care in Basaveshwaranagar.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Information */}
                    <div className="space-y-10 bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">

                        {/* Decorative Background Element */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-gold/10 rounded-bl-full pointer-events-none"></div>

                        <div>
                            <h3 className="text-3xl font-bold text-primary-navy font-serif mb-6">Contact Details</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary-navy group-hover:text-white transition-colors">
                                        <MapPin className="text-primary-gold w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-primary-navy text-lg mb-1">Clinic Address</h4>
                                        <p className="text-gray-600 leading-relaxed">
                                            E 37/1, 1st Floor, 80 Feet Road, KHB Colony,<br />
                                            Basaveshwaranagar, Bangalore<br />
                                            <span className="text-sm font-medium text-primary-gold">Opposite Punya Hospital</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary-navy group-hover:text-white transition-colors">
                                        <Phone className="text-primary-gold w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-primary-navy text-lg mb-1">Phone</h4>
                                        <p className="text-gray-600">+91 XXXXX XXXXX</p>
                                        <p className="text-gray-600">+91 XXXXX XXXXX</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary-navy group-hover:text-white transition-colors">
                                        <Clock className="text-primary-gold w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-primary-navy text-lg mb-1">Opereating Hours</h4>
                                        <p className="text-gray-600">Mon - Sat: 10:00 AM - 8:30 PM</p>
                                        <p className="text-gray-600">Sunday: By Appointment Only</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div id="appointment" className="pt-8 border-t border-gray-200">
                            <h3 className="text-2xl font-bold text-primary-navy font-serif mb-6">Request an Appointment</h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Your Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent transition-all" />
                                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent transition-all" />
                                </div>
                                <select name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent transition-all text-gray-500">
                                    <option value="Select Service">Select Service</option>
                                    <option value="Pediatric Dentistry">Pediatric Dentistry</option>
                                    <option value="Aesthetic Dentistry">Aesthetic Dentistry</option>
                                    <option value="Implant Prosthodontics">Implant Prosthodontics</option>
                                    <option value="General Consultation">General Consultation</option>
                                </select>
                                <button type="submit" className="w-full bg-primary-navy text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-primary-accent transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2 group">
                                    Book Now
                                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                            </form>
                        </div>

                    </div>

                    {/* Map */}
                    <div className="h-full min-h-[500px] rounded-3xl overflow-hidden shadow-lg border border-gray-200 group relative">
                        <div className="absolute inset-0 bg-primary-navy/5 pointer-events-none group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8920155097893!2d77.5342416!3d12.97875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3dd59d57a229%3A0xc3f5ce6a8473ecb8!2s80%20Feet%20Rd%2C%20KHB%20Colony%2C%20Basaveshwar%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560079!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                        ></iframe>

                        {/* Map Overlay Card */}
                        <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white z-20 md:hidden lg:block hidden">
                            <p className="font-bold text-primary-navy mb-1 flex items-center gap-2">
                                <Star className="w-4 h-4 text-primary-gold fill-current" />
                                Prime Location
                            </p>
                            <p className="text-sm text-gray-600">Easily accessible in Basaveshwaranagar with ample parking spaces available for our patients.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
