import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function SectionWrapper({
    id,
    children,
    className,
    background = 'white',
    containerClassName
}) {
    const bgColors = {
        white: 'bg-white',
        gray: 'bg-gray-50',
        dark: 'bg-neutral-950',
        gradient: 'bg-gradient-to-br from-primary-50/50 to-white'
    };

    return (
        <section
            id={id}
            className={cn(
                "py-16 md:py-24 relative overflow-hidden",
                bgColors[background] || background,
                className
            )}
        >
            <div className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", containerClassName)}>
                {children}
            </div>
        </section>
    );
}
