
import React from 'react';
import { motion } from 'framer-motion';
import cateringImg from '../assets/catering.png';

const About = () => {
    return (
        <div className="bg-stone-50 min-h-screen">
            {/* Header */}
            <div className="relative h-[40vh] bg-stone-900 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-stone-900/80 z-10"></div>
                <img src={cateringImg} alt="About Background" className="absolute inset-0 w-full h-full object-cover" />
                <div className="relative z-20 text-center px-4">
                    <h1 className="text-5xl font-bold text-white mb-4">About Suvai</h1>
                    <p className="text-xl text-stone-300 max-w-2xl mx-auto">The Story of Authentic Flavors</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="prose prose-lg prose-amber mx-auto text-stone-600"
                >
                    <p className="lead text-2xl font-light text-stone-800 mb-8">
                        "Suvai" means <span className="text-amber-600 font-bold">Taste</span> in Tamil. And that is exactly what we deliver - the authentic, unadulterated taste of South India.
                    </p>
                    <p className="mb-6">
                        Founded in Cologne with a passion for bringing home-style cooking to Germany, Suvai Essence of India has grown from a small catering service to a beloved name for authentic South Indian cuisine. We believe that food is not just about sustenance, but about memory, culture, and joy.
                    </p>
                    <p className="mb-6">
                        Our chefs hail from traditional culinary families in Tamil Nadu, bringing with them secret spice blends and time-honored cooking techniques. We refuse to compromise on quality, sourcing fresh ingredients and grinding our own spices.
                    </p>
                    <div className="my-12 p-8 bg-white rounded-2xl shadow-lg border-l-4 border-amber-500">
                        <h3 className="text-2xl font-bold text-stone-900 mb-4">Our Mission</h3>
                        <p className="italic">
                            To serve food that touches the soul, creating a bridge between the vibrant streets of Chennai and the heart of Cologne.
                        </p>
                    </div>
                    <p>
                        Whether it's a grand wedding feast or a comforting plate of Idli-Sambar, we pour our heart into every dish. Join us on this culinary journey.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
