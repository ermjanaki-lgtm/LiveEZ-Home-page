import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './SectionWrapper';

export default function SectionHeader({
    title,
    subtitle,
    badge,
    align = 'center',
    className,
    lightMode = false
}) {
    return (
        <div className={cn(
            "mb-12",
            align === 'center' ? 'text-center' : 'text-left',
            className
        )}>
            {badge && (
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={cn(
                        "inline-block py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase mb-3",
                        lightMode
                            ? "bg-white/10 text-primary-300"
                            : "bg-primary-50 text-primary-600"
                    )}
                >
                    {badge}
                </motion.span>
            )}

            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className={cn(
                    "text-3xl md:text-4xl font-bold tracking-tight",
                    lightMode ? "text-white" : "text-gray-900"
                )}
            >
                {title}
            </motion.h2>

            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className={cn(
                        "mt-4 text-lg max-w-2xl mx-auto",
                        lightMode ? "text-gray-400" : "text-gray-500"
                    )}
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
}
