
import React from 'react';
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white">SUVAI <span className="text-amber-500">Essence</span></h3>
                        <p className="text-stone-400 text-sm leading-relaxed">
                            Authentic Home-Style South Indian Catering & Street Food in Köln. Bringing the true taste of India to your plate.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="https://www.facebook.com/p/suvaiessence-61562961653522/" target="_blank" rel="noopener noreferrer" className="bg-stone-800 p-2 rounded-full hover:bg-blue-600 hover:text-white transition-colors">
                                <FaFacebookF />
                            </a>
                            <a href="https://www.instagram.com/suvai.essence/" target="_blank" rel="noopener noreferrer" className="bg-stone-800 p-2 rounded-full hover:bg-pink-600 hover:text-white transition-colors">
                                <FaInstagram />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link to="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
                            <li><Link to="/menu" className="hover:text-amber-500 transition-colors">Our Menu</Link></li>
                            <li><Link to="/events" className="hover:text-amber-500 transition-colors">Catering Services</Link></li>
                            <li><Link to="/gallery" className="hover:text-amber-500 transition-colors">Gallery</Link></li>
                            <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="md:col-span-2">
                        <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 text-amber-500 flex-shrink-0" />
                                <div>
                                    <p>Buchheimer weg 42, 51107 Köln</p>
                                    <p>Gerichtsstand: Köln Porz</p>
                                    <p>Ust-IdNr.: 216/5836/1663</p>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-amber-500 flex-shrink-0" />
                                <span>+49 176 8338 1997</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-amber-500 flex-shrink-0" />
                                <span>suvaiessenceofindia@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-stone-800 mt-12 pt-8 text-center text-xs text-stone-500">
                    <p>© {new Date().getFullYear()} Suvai Essence of India. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
