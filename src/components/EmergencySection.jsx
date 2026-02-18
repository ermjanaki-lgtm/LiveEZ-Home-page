import React from 'react';
import { Phone, Shield, Ambulance, Flame } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const emergencyContacts = [
    { name: 'Police Dept', number: '100', icon: Shield, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Ambulance', number: '102', icon: Ambulance, color: 'text-red-600', bg: 'bg-red-100' },
    { name: 'Fire Brigade', number: '101', icon: Flame, color: 'text-orange-600', bg: 'bg-orange-100' },
    { name: 'Women Helpline', number: '1091', icon: Phone, color: 'text-purple-600', bg: 'bg-purple-100' },
];

export default function EmergencySection() {
    return (
        <SectionWrapper background="white">
            <SectionHeader
                badge="Emergency Support"
                title="Important Contacts"
                subtitle="Quick access to essential services when you need them most. Tap to call directly from your device."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {emergencyContacts.map((contact) => (
                    <a
                        key={contact.name}
                        href={`tel:${contact.number}`}
                        className="group flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-transparent transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className={`w-16 h-16 rounded-full ${contact.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                            <contact.icon className={`w-8 h-8 ${contact.color}`} />
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 mb-1">{contact.name}</h3>
                        <p className="text-2xl font-bold text-gray-800 group-hover:text-[var(--primary-blue)] transition-colors">
                            {contact.number}
                        </p>
                        <span className="mt-2 text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded">
                            Tap to Call
                        </span>
                    </a>
                ))}
            </div>
        </SectionWrapper>
    );
}
