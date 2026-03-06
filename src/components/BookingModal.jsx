import React, { useState } from 'react';
import { X } from 'lucide-react';

const BookingModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: 'General Consultation',
        date: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, phone, service, date } = formData;

        // Construct WhatsApp Message
        const text = `Hi Fab Dental, I want to book a consultation.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Service:* ${service}\n*Preferred Date:* ${date || 'Not specified'}`;
        const encodedText = encodeURIComponent(text);

        // Redirect to WhatsApp
        window.open(`https://wa.me/916361715396?text=${encodedText}`, '_blank');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-navy/40 backdrop-blur-sm transition-opacity duration-300">
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-300">

                {/* Header */}
                <div className="bg-primary-navy p-6 pb-8 relative">
                    {/* Abstract background shape */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-gold/10 rounded-bl-full pointer-events-none"></div>

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white hover:text-primary-gold transition-colors focus:outline-none"
                    >
                        <X size={24} />
                    </button>
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">Book Your Visit</h3>
                    <p className="text-gray-300 text-sm">Schedule your consultation with our premium specialists.</p>
                </div>

                {/* Form */}
                <div className="p-6 -mt-4 relative bg-white rounded-t-3xl">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent transition-all bg-gray-50"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 XXXXX XXXXX"
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent transition-all bg-gray-50"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent transition-all bg-gray-50 text-gray-700"
                                >
                                    <option value="General Consultation">General Consultation</option>
                                    <option value="Pediatric Dentistry">Pediatric Dentistry</option>
                                    <option value="Aesthetic Dentistry">Aesthetic Dentistry</option>
                                    <option value="Implant Prosthodontics">Implant Prosthodontics</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-gold focus:border-transparent transition-all bg-gray-50 text-gray-700"
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <button type="submit" className="w-full bg-primary-navy text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-primary-accent transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2 group">
                                Confirm Booking
                                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                        </div>

                        <p className="text-xs text-center text-gray-500 mt-4">
                            By clicking "Confirm Booking", you will be redirected to WhatsApp to send your details securely.
                        </p>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingModal;
