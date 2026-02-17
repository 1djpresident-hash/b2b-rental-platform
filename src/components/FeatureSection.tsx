'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Users } from 'lucide-react';

const features = [
    {
        icon: ShieldCheck,
        title: "Verified Dealers Only",
        description: "Strict verification ensures a trusted network of professionals."
    },
    {
        icon: TrendingUp,
        title: "Maximum Profitability",
        description: "Wholesale rates designed to maximize your margin."
    },
    {
        icon: Users,
        title: "Dedicated Support",
        description: "24/7 priority support channel for our partners."
    }
];

export default function FeatureSection() {
    return (
        <section className="relative w-full bg-[#050505] py-24 md:py-32">
            <div className="container mx-auto px-4">
                {/* Typography Emphasis */}
                <div className="mb-24 text-center">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl font-black uppercase leading-none tracking-tighter text-white/5 md:text-8xl lg:text-[10rem]"
                    >
                        Exclusive
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative -mt-8 md:-mt-16"
                    >
                        <p className="text-3xl font-bold text-white md:text-6xl">
                            Only for <span className="text-blue-500">Certified Dealers</span>
                        </p>
                    </motion.div>
                </div>

                {/* Feature Cards */}
                <div className="grid gap-8 md:grid-cols-3">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="group rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-blue-500/30 hover:bg-white/10"
                        >
                            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="mb-3 text-xl font-semibold text-white">{feature.title}</h3>
                            <p className="text-gray-400">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
