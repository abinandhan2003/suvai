import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import cateringImg from '../assets/catering.png';
import weddingImg from '../assets/event_wedding.png';
import birthdayImg from '../assets/event_birthday.png';
import privateImg from '../assets/event_private.png';
import customImg from '../assets/event_custom.png';

const events = [
    {
        title: "Wedding Party",
        description: "Make your special day unforgettable with our grand wedding feasts. From traditional plantain leaf service to modern buffets. We handle everything from the welcome drinks to the dessert counter with elegance.",
        image: weddingImg
    },
    {
        title: "Birthday Party",
        description: "Celebrate another year of joy with delicious food that kids and adults will love. Custom cakes, fun finger foods, and a vibrant atmosphere enabled by our catering.",
        image: birthdayImg
    },
    {
        title: "Private Party",
        description: "Intimate gatherings, house warmings, or family reunions - we bring the restaurant to your home with our private dining packages. Enjoy 5-star service in your dining room.",
        image: privateImg
    },
    {
        title: "Custom Party",
        description: "Tailored menus to suit your specific theme and dietary requirements. Whether it's a corporate lunch, an outdoor picnic, or a festival celebration, we adapt to your needs.",
        image: customImg
    }
];

const Events = () => {
    const navigate = useNavigate();

    const handleBookEvent = (eventName) => {
        navigate('/contact', { state: { interest: eventName } });
    };

    return (
        <div className="bg-stone-50 min-h-screen pb-20">
            <div className="relative h-[50vh]">
                <img src={cateringImg} alt="Catering Service" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-stone-900/60 flex items-center justify-center">
                    <div className="text-center text-white p-4">
                        <motion.h1
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-5xl md:text-6xl font-bold mb-4"
                        >
                            Catering & Events
                        </motion.h1>
                        <motion.p
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl max-w-2xl mx-auto text-stone-200"
                        >
                            We bring the Suvai experience to your venue. Flawless service, exquisite tastes.
                        </motion.p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="space-y-24">
                    {events.map((event, index) => (
                        <motion.div
                            key={event.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
                        >
                            <div className="flex-1 w-full">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-amber-500/100 mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                                </div>
                            </div>

                            <div className="flex-1 space-y-6">
                                <h2 className="text-4xl font-bold text-stone-900">{event.title}</h2>
                                <div className="w-20 h-1 bg-amber-500 rounded-full" />
                                <p className="text-lg text-stone-600 leading-relaxed font-light">
                                    {event.description}
                                </p>
                                <button
                                    onClick={() => handleBookEvent(event.title)}
                                    className="px-8 py-3 border-2 border-stone-900 text-stone-900 font-bold hover:bg-stone-900 hover:text-white transition-all rounded-full uppercase tracking-wider text-sm"
                                >
                                    Book This Event
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Events;
