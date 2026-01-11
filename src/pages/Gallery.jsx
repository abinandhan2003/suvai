
import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero_bg.png';
import catering from '../assets/catering.png';
import starter from '../assets/starter.png';
import dosa from '../assets/dosa.png';
import chef from '../assets/chef.png';

const images = [
    { src: heroBg, category: 'Atmosphere' },
    { src: catering, category: 'Events' },
    { src: starter, category: 'Food' },
    { src: dosa, category: 'Food' },
    // Duplicate for grid effect until we have more real images
    { src: catering, category: 'Services' },
    { src: chef, category: 'Kitchen' },
];

const Gallery = () => {
    return (
        <div className="bg-stone-50 min-h-screen py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">Our Gallery</h1>
                <p className="text-stone-600 text-lg">A glimpse into the world of Suvai</p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className="relative aspect-square overflow-hidden rounded-2xl shadow-md cursor-pointer group"
                        >
                            <img
                                src={img.src}
                                alt="Gallery Item"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-bold text-lg tracking-wide uppercase">{img.category}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
