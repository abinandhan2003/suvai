
import React from 'react';
import { motion } from 'framer-motion';
import { menuItems } from '../data/data';
import dosaImg from '../assets/dosa.png';

const Menu = () => {
    return (
        <div className="bg-stone-50 min-h-screen pb-20">
            {/* Header */}
            <div className="relative h-[40vh] flex items-center justify-center bg-stone-900 overflow-hidden">
                <img src={dosaImg} alt="Menu Header" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 to-transparent" />
                <div className="relative z-10 text-center px-4">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight"
                    >
                        Our Menu
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-stone-200 font-light"
                    >
                        Authentic Flavors from the Heart of South India
                    </motion.p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-20">
                <div className="space-y-16">
                    {menuItems.map((category, index) => (
                        <div key={category.category} className="bg-white rounded-3xl shadow-xl overflow-hidden">
                            {/* Category Header with Cover Image */}
                            <div className="relative h-48 md:h-64 overflow-hidden">
                                <img
                                    src={category.image}
                                    alt={category.category}
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/50 flex items-end p-8">
                                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide border-l-4 border-amber-500 pl-4">
                                        {category.category}
                                    </h2>
                                </div>
                            </div>

                            <div className="p-4 md:p-10 overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b-2 border-stone-100">
                                            {category.columns.map((col) => (
                                                <th key={col} className="py-4 px-4 text-amber-600 font-bold uppercase text-sm tracking-wider">
                                                    {col}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone-100">
                                        {category.items.map((item, i) => (
                                            <motion.tr
                                                initial={{ opacity: 0, y: 10 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: i * 0.05 }}
                                                key={i}
                                                className="hover:bg-amber-50/50 transition-colors group"
                                            >
                                                <td className="py-4 px-4 font-semibold text-stone-900 group-hover:text-amber-700">
                                                    {item.name}
                                                </td>
                                                {item.qty && (
                                                    <td className="py-4 px-4 text-stone-600">
                                                        {item.qty}
                                                    </td>
                                                )}
                                                <td className="py-4 px-4 text-stone-900 font-bold">
                                                    {item.price} €
                                                </td>
                                                {item.minOrder && (
                                                    <td className="py-4 px-4 text-stone-600 italic">
                                                        {item.minOrder}
                                                    </td>
                                                )}
                                                {item.minPrice && (
                                                    <td className="py-4 px-4 text-amber-600 font-semibold">
                                                        {item.minPrice} {item.minPrice !== '—' ? '€' : ''}
                                                    </td>
                                                )}
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer Note */}
            <div className="max-w-3xl mx-auto px-4 text-center mt-16 text-stone-500 italic">
                <p>* Prices and availability are subject to change. Please contact us for the most accurate quotes for your specific event needs.</p>
            </div>
        </div>
    );
};

export default Menu;
