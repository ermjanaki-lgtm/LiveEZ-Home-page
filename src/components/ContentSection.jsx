import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

export default function ContentSection() {
    return (
        <SectionWrapper id="about" background="white">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="md:w-1/2"
                >
                    <div className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm mb-4">
                        About Association
                    </div>
                    <h2 className="text-4xl font-bold mb-6 text-gray-900 leading-tight">
                        Building a Better <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-primary-500">Community</span> Together
                    </h2>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                        Welcome to the beating heart of our residential community. LiveEZ connects neighbors,
                        streamlines services, and ensures safety for everyone. From instant emergency
                        response to community events, we are dedicated to making your living experience effortless.
                    </p>
                    <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                        Our association, led by passionate volunteers, strives to maintain transparency
                        and foster a welcoming environment for all residents.
                    </p>

                    <button className="group flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-full hover:shadow-lg hover:shadow-primary-500/30 transition-all shadow-md transform hover:-translate-y-1">
                        Read More
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="md:w-1/2 relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-2xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
                    <img
                        src="https://loremflickr.com/800/600/community,meeting"
                        alt="Community Meeting"
                        className="relative rounded-2xl shadow-xl w-full h-auto object-cover z-10"
                    />

                    {/* Decorative elements */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg z-20 hidden md:block animate-bounce-slow border-l-4 border-secondary-500">
                        <div className="flex items-center gap-3">
                            <div className="bg-secondary-100 p-2 rounded-full">
                                <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-semibold uppercase">Community Status</p>
                                <p className="text-sm font-bold text-gray-800">100% Secure</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
