import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const banners = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        title: 'Modern Living Redefined',
        subtitle: 'Experience comfort and luxury in every corner of your home.'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1453&q=80',
        title: 'Smart Community Management',
        subtitle: 'Connect with neighbors and manage services effortlessly.'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        title: 'Secure & Serene Environment',
        subtitle: 'Advanced security features for your peace of mind.'
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1600566753086-00f18cf6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        title: 'Amenities at Your Doorstep',
        subtitle: 'From gyms to parks, everything you need is right here.'
    }
];

export default function BannerCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const navigate = (direction) => {
        if (direction === 'prev') {
            setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
        } else {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }
    };

    return (
        <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-gray-900 mt-16">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${banners[currentIndex].image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
                        >
                            {banners[currentIndex].title}
                        </motion.h2>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="text-lg md:text-xl font-light text-gray-200 max-w-2xl drop-shadow-md"
                        >
                            {banners[currentIndex].subtitle}
                        </motion.p>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
                onClick={() => navigate('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full text-white transition-all z-10"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={() => navigate('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full text-white transition-all z-10"
            >
                <ChevronRight size={24} />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {banners.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-[var(--primary-blue)] w-8' : 'bg-white/50 hover:bg-white'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
