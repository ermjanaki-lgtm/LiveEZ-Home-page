import React from 'react';

const ads = [
    { id: 1, text: 'Interior Design', image: 'https://loremflickr.com/500/350/interiordesign' },
    { id: 2, text: 'Home Cleaning', image: 'https://loremflickr.com/500/350/cleaning' },
    { id: 3, text: 'Plumbing Services', image: 'https://loremflickr.com/500/350/plumbing' },
    { id: 4, text: 'Electrical Repairs', image: 'https://loremflickr.com/500/350/electrician' },
    { id: 5, text: 'Garden Maintenance', image: 'https://loremflickr.com/500/350/garden' },
    { id: 6, text: 'Security Systems', image: 'https://loremflickr.com/500/350/security' },
];

import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

export default function AdScrollSection() {
    return (
        <SectionWrapper id="services" background="gray">
            <SectionHeader
                title="Trusted Partners"
                subtitle="Services you can rely on, right at your doorstep."
            />

            <div className="relative w-full overflow-hidden mask-fade">
                {/* Marquee Container */}
                <div className="flex animate-marquee hover:[animation-play-state:paused] py-4">
                    {/* Loop twice to create seamless effect */}
                    {[...ads, ...ads].map((ad, index) => (
                        <div
                            key={`${ad.id}-${index}`}
                            className="flex-shrink-0 w-72 h-48 bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden group relative cursor-pointer"
                        >
                            <img
                                src={ad.image}
                                alt={ad.text}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                                <h3 className="text-white font-semibold text-lg">{ad.text}</h3>
                            </div>

                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-[var(--primary-blue)]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="text-white border border-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-[var(--primary-blue)] transition-colors">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
