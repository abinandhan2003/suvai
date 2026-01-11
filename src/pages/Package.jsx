
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { packages } from '../data/data';
import { FaCheck } from 'react-icons/fa';

const Package = () => {
    const navigate = useNavigate();

    const handleSelectPackage = (packageName) => {
        navigate('/contact', { state: { interest: packageName } });
    };

    return (
        <div className="bg-stone-50 min-h-screen py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">Catering Packages</h1>
                <p className="text-stone-600 text-lg">Choose the perfect plan for your event</p>
            </div>

            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                {packages.map((pkg, index) => (
                    <motion.div
                        key={pkg.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative rounded-2xl p-8 shadow-xl ${index === 1 ? 'bg-amber-500 text-white transform md:-translate-y-4' : 'bg-white text-stone-900'}`}
                    >
                        {index === 1 && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-stone-900 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                                Most Popular
                            </div>
                        )}
                        <h3 className={`text-2xl font-bold mb-2 ${index === 1 ? 'text-white' : 'text-stone-800'}`}>{pkg.name}</h3>
                        <div className="text-3xl font-bold mb-8">
                            {pkg.price}
                        </div>
                        <ul className="space-y-4 mb-8">
                            {pkg.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <FaCheck className={`mt-1 flex-shrink-0 ${index === 1 ? 'text-white' : 'text-amber-500'}`} />
                                    <span className="opacity-90">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <button
                            onClick={() => handleSelectPackage(pkg.name)}
                            className={`w-full py-3 rounded-xl font-bold transition-colors ${index === 1
                                    ? 'bg-white text-amber-600 hover:bg-stone-100'
                                    : 'bg-stone-900 text-white hover:bg-stone-800'
                                }`}>
                            Select Package
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Package;
