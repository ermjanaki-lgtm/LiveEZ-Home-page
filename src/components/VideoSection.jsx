import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

export default function VideoSection({ youtubeLink }) {
    const [isPlaying, setIsPlaying] = useState(false);

    if (!youtubeLink) return null;

    return (
        <SectionWrapper background="white">
            <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">

                <div className="md:w-1/2 text-center md:text-left">
                    <span className="text-[var(--primary-blue)] font-semibold tracking-wider text-sm uppercase mb-2 block">
                        Watch Our Story
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                        Experience the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)]">Community Living</span>
                    </h2>
                    <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                        Discover how LiveEZ transforms everyday living into an extraordinary experience with smart integration and community-focused features.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsPlaying(true)}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--primary-blue)] text-white rounded-full font-semibold shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all group"
                    >
                        <div className="bg-white/20 p-1.5 rounded-full">
                            <Play size={20} fill="currentColor" className="ml-0.5" />
                        </div>
                        Play Video
                    </motion.button>
                </div>

                <div className="md:w-1/2 relative">
                    {/* Thumbnail / Placeholder */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video group cursor-pointer" onClick={() => setIsPlaying(true)}>
                        <img
                            src="https://loremflickr.com/800/600/community,living"
                            alt="Video Thumbnail"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Play size={32} fill="#00B5E2" className="text-[var(--primary-blue)] ml-1" />
                            </div>
                        </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 bg-[var(--primary-green)]/20 rounded-full blur-2xl"></div>
                    <div className="absolute -z-10 -top-6 -left-6 w-40 h-40 bg-[var(--primary-blue)]/20 rounded-full blur-2xl"></div>
                </div>
            </div>

            {/* Video Modal Overlay */}
            <AnimatePresence>
                {isPlaying && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setIsPlaying(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsPlaying(false)}
                                className="absolute top-4 right-4 z-10 text-white/70 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all"
                            >
                                <X size={24} />
                            </button>
                            <iframe
                                src={`${youtubeLink}?autoplay=1&rel=0`}
                                title="YouTube video player"
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </SectionWrapper>
    );
}
