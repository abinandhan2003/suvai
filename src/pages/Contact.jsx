import React, { useEffect, useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';

const Contact = () => {
    const location = useLocation();
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (location.state?.interest) {
            setMessage(`I am interested in booking: ${location.state.interest}. Please provide more details.`);
        }
    }, [location]);

    return (
        <div className="min-h-screen bg-stone-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-stone-900 mb-4">Contact Us</h1>
                    <p className="text-lg text-stone-600">Get in touch to book your table or catering event</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-stone-100">
                        <h2 className="text-2xl font-bold text-amber-600 mb-8">Get in Touch</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                                    <FaMapMarkerAlt size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-stone-900">Address</h3>
                                    <p className="text-stone-600">Buchheimer weg 42, 51107 Köln</p>
                                    <p className="text-stone-600">Gerichtsstand: Köln Porz</p>
                                    <p className="text-stone-600">Ust-IdNr.: 216/5836/1663</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                                    <FaPhoneAlt size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-stone-900">Phone</h3>
                                    <p className="text-stone-600">+49 176 8338 1997</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-amber-100 p-3 rounded-full text-amber-600">
                                    <FaEnvelope size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-stone-900">Email</h3>
                                    <p className="text-stone-600">suvaiessenceofindia@gmail.com</p>
                                </div>
                            </div>

                            <div className="border-t border-stone-100 pt-6 mt-6">
                                <h3 className="font-bold text-stone-900 mb-4">Follow Us</h3>
                                <div className="flex gap-4">
                                    <a href="https://www.facebook.com/p/suvaiessence-61562961653522/" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white p-3 rounded-full hover:opacity-90 transition-opacity">
                                        <FaFacebook size={20} />
                                    </a>
                                    <a href="https://www.instagram.com/suvai.essence/" target="_blank" rel="noopener noreferrer" className="bg-pink-600 text-white p-3 rounded-full hover:opacity-90 transition-opacity">
                                        <FaInstagram size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-stone-100">
                        <h2 className="text-2xl font-bold text-amber-600 mb-8">Send a Message</h2>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Your Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-amber-500 outline-none transition-colors bg-stone-50" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-amber-500 outline-none transition-colors bg-stone-50" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                                <textarea
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-amber-500 outline-none transition-colors bg-stone-50"
                                    placeholder="I would like to inquire about..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                ></textarea>
                            </div>
                            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-amber-500/20">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
