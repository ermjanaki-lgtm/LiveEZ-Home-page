import { motion } from 'framer-motion';
import { Phone, CheckCircle } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const mockMembers = [
    { id: 1, name: "John Doe", role: "Manager", photo: "https://loremflickr.com/500/500/man,business", phone: "+1 234 567 890" },
    { id: 2, name: "Jane Smith", role: "Secretary", photo: "https://loremflickr.com/500/500/woman,professional", phone: "+1 098 765 432" },
    { id: 3, name: "Robert Fox", role: "Accountant", photo: "https://loremflickr.com/500/500/man,suit", phone: "+1 456 123 789" },
    { id: 4, name: "Maria Garcia", role: "Coordinator", photo: "https://loremflickr.com/500/500/woman,smiling", phone: "+1 321 654 987" },
];

export default function NameCardsSection() {
    const CustomTitle = (
        <span className="relative inline-block">
            <span className="relative z-10 text-gray-800">Our Team</span>
            <span className="absolute -bottom-2 left-0 w-full h-3 bg-secondary-300/50 -z-0 rounded-full skew-x-12"></span>
        </span>
    );

    return (
        <SectionWrapper background="gradient">
            <SectionHeader title={CustomTitle} />

            <div className="relative w-full overflow-hidden mask-fade">
                <div className="flex animate-marquee-reverse-slow hover:[animation-play-state:paused] gap-8 py-4">
                    {[...mockMembers, ...mockMembers, ...mockMembers, ...mockMembers].map((member, index) => (
                        <motion.div
                            key={`${member.id}-${index}`}
                            className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-primary-100/50 transition-all duration-300 border border-gray-100 hover:border-primary-100 flex-shrink-0 w-72"
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.5 }}
                        >
                            {/* Photo Display */}
                            <div className="relative w-32 h-32 mx-auto mb-6">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary-400 to-secondary-400 rounded-2xl blur opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                                <motion.img
                                    src={member.photo}
                                    alt={member.name}
                                    className="w-full h-full object-cover rounded-2xl border-4 border-white shadow-sm relative z-10"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                />
                                <div className="absolute -bottom-2 -right-2 bg-secondary-500 rounded-full p-1 border-2 border-white z-20">
                                    <CheckCircle size={12} className="text-white" />
                                </div>
                            </div>

                            <div className="text-center">
                                <h3 className="font-bold text-lg text-gray-800 mb-1 group-hover:text-primary-600 transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-sm font-medium text-secondary-600 mb-3 uppercase tracking-wide">
                                    {member.role}
                                </p>
                                <div className="flex items-center justify-center gap-2 text-gray-500 bg-gray-50 py-2 px-4 rounded-full mx-auto w-max group-hover:bg-primary-50 group-hover:text-primary-700 transition-colors duration-300">
                                    <Phone size={14} />
                                    <span className="text-sm font-semibold">{member.phone}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
