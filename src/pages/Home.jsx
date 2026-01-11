
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { testimonials } from '../data/data';
import heroBg from '../assets/hero_bg.png';
import starterImg from '../assets/starter.png';
import { FaArrowRight, FaStar } from 'react-icons/fa';

const Home = () => {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroBg}
                        alt="South Indian Feast"
                        className="w-full h-full object-cover brightness-[0.4]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-80" />
                </div>

                {/* Content */}
                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-amber-500 font-bold tracking-wider uppercase mb-4 text-sm md:text-base">Welcome to</h2>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 font-display tracking-tight leading-tight">
                            SUVAI
                            <span className="block text-3xl md:text-5xl font-light mt-2 text-stone-200">Essence of India</span>
                        </h1>
                        <p className="text-lg md:text-2xl text-stone-300 max-w-2xl mx-auto mb-10 font-light">
                            Authentic Home-Style South Indian Catering & Street Food in Köln.
                            Experience the vibrant flavors of tradition.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/menu">
                                <button className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-amber-500/30">
                                    View Menu
                                </button>
                            </Link>
                            <Link to="/contact">
                                <button className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-stone-900 text-white rounded-full font-bold text-lg transition-all backdrop-blur-sm">
                                    Book Catering
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
                >
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                        <div className="w-1 h-2 bg-white/50 rounded-full" />
                    </div>
                </motion.div>
            </section>

            {/* Intro / About Teaser */}
            <section className="py-20 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <img
                                src={starterImg}
                                alt="Delicious Starters"
                                className="rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-500 w-full object-cover h-[400px]"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h3 className="text-amber-600 font-bold uppercase tracking-wide mb-2">Our Story</h3>
                            <h2 className="text-4xl font-bold text-stone-900 mb-6">A Taste of Home in Cologne</h2>
                            <p className="text-stone-600 text-lg mb-6 leading-relaxed">
                                Suvai brings the authentic culinary heritage of South India to Germany.
                                From crispy Dosas to aromatic Biryanis, every dish is prepared with love,
                                traditional spices, and fresh ingredients. We specialize in catering for
                                weddings, parties, and private events.
                            </p>
                            <Link to="/about" className="inline-flex items-center text-amber-600 font-bold hover:text-amber-700 transition-colors">
                                Read More About Us <FaArrowRight className="ml-2" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-amber-50 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-amber-50 rounded-full blur-3xl opacity-50"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h3 className="text-amber-600 font-bold uppercase tracking-wide mb-2">Testimonials</h3>
                        <h2 className="text-4xl font-bold text-stone-900">What Our Guests Say</h2>
                    </div>

                    {/* Marquee Container */}
                    <div className="relative w-full overflow-hidden group">
                        <div className="flex gap-8 w-max animate-marquee group-hover:pause">
                            {/* Duplicate testimonials multiple times for smooth infinite scroll */}
                            {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, index) => (
                                <div
                                    key={`${t.id}-${index}`}
                                    className="w-[350px] md:w-[450px] bg-stone-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-stone-100 flex-shrink-0"
                                >
                                    <div className="flex text-amber-400 mb-4">
                                        {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                                    </div>
                                    <p className="text-stone-600 italic mb-6 text-lg leading-relaxed">"{t.text}"</p>
                                    <div className="flex items-center gap-4">
                                        <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-amber-100" />
                                        <div>
                                            <h4 className="font-bold text-stone-900 text-lg">{t.name}</h4>
                                            <span className="text-sm text-stone-500 font-medium">Happy Customer</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
