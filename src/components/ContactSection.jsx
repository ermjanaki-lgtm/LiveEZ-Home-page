import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

export default function ContactSection() {
    return (
        <SectionWrapper id="contact" background="dark" className="text-white">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-50"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <SectionHeader
                        title="Get in Touch"
                        align="left"
                        className="mb-8"
                        lightMode={true}
                    />

                    <div className="space-y-8">
                        {/* Association Name */}
                        <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-primary-500/50 transition-colors group">
                            <div className="p-3 bg-primary-500/20 rounded-lg group-hover:bg-primary-500 transition-colors">
                                <MapPin className="text-primary-400 group-hover:text-white transition-colors" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-xl mb-1 text-primary-400 group-hover:text-primary-300 transition-colors">
                                    Mascot Owners Welfare Association
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    123, Green Valley Lane,<br />
                                    Tech City, Karnataka 560001
                                </p>
                            </div>
                        </div>

                        {/* Email & Phone */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-secondary-500/50 transition-colors group">
                                <div className="flex items-center gap-3 mb-3">
                                    <Mail className="text-secondary-400 group-hover:animate-bounce" size={20} />
                                    <span className="font-semibold text-gray-300">Email Us</span>
                                </div>
                                <p className="text-lg font-medium text-white break-all">contact@liveez.com</p>
                            </div>

                            <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-secondary-500/50 transition-colors group">
                                <div className="flex items-center gap-3 mb-3">
                                    <Phone className="text-secondary-400 group-hover:animate-pulse" size={20} />
                                    <span className="font-semibold text-gray-300">Call Us</span>
                                </div>
                                <p className="text-lg font-medium text-white">+91 98765 43210</p>
                            </div>
                        </div>

                        {/* Socials */}
                        <div>
                            <p className="font-semibold text-gray-400 mb-4 uppercase tracking-wider text-sm">Follow Us</p>
                            <div className="flex gap-4">
                                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                                    <a
                                        key={idx}
                                        href="#"
                                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 hover:scale-110 transition-all duration-300 group"
                                    >
                                        <Icon size={18} className="text-white group-hover:text-white" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group"
                >
                    {/* Using an iframe for Google Maps */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.598687258327!2d77.63935271482186!3d12.933496090880628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15c7e3f22c67%3A0x6b8084803bd57980!2sKoramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1645437891234!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(100%) invert(90%) hue-rotate(180deg)' }}
                        allowFullScreen=""
                        loading="lazy"
                        className="group-hover:filter-none transition-all duration-700"
                    ></iframe>

                    <div className="absolute inset-0 pointer-events-none border-[12px] border-white/5 rounded-3xl"></div>
                </motion.div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} LiveEZ. All rights reserved. Designed with passion.
            </div>
        </SectionWrapper>
    );
}
