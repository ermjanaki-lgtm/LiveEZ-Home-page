import React, { useState } from 'react';
import { Menu, X, Home, Info, Phone, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#', icon: Home },
        { name: 'About', href: '#about', icon: Info },
        { name: 'Services', href: '#services', icon: Users },
        { name: 'Contact', href: '#contact', icon: Phone },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--primary-blue)] to-[var(--primary-green)] flex items-center justify-center text-white font-bold text-xl shadow-md">
                            L
                        </div>
                        <span className="font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary-blue)] to-[var(--primary-green)]">
                            LiveEZ
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-600 hover:text-[var(--primary-blue)] transition-colors duration-300 font-medium text-sm flex items-center gap-1 group"
                            >
                                <link.icon className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -ml-5 group-hover:ml-0 duration-300" />
                                {link.name}
                            </a>
                        ))}
                        <a href="#contact" className="bg-[var(--primary-green)] hover:bg-opacity-90 text-white px-5 py-2 rounded-full font-medium transition-all shadow-lg shadow-green-200 hover:shadow-green-300 active:scale-95 text-sm">
                            Get Started
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-[var(--primary-blue)] focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-2 shadow-inner">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-[var(--primary-blue)] transition-colors flex items-center gap-3"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <link.icon className="w-5 h-5 text-gray-400" />
                                    {link.name}
                                </a>
                            ))}
                            <div className="pt-2">
                                <a
                                    href="#contact"
                                    className="w-full bg-[var(--primary-green)] text-white px-4 py-3 rounded-lg font-medium shadow-md block text-center"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Get Started
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
