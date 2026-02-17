'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

export default function HeroSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <section ref={ref} className="relative h-screen w-full overflow-hidden bg-black">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop"
                    alt="Luxury Black Car"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-[#050505]" />
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    <h2 className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-blue-500">
                        AMC Rent-a-car
                    </h2>
                    <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                        The Future of <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                            Dealer Mobility
                        </span>
                    </h1>
                    <p className="mb-10 text-lg text-gray-300 md:text-xl">
                        Experience the premium standard in B2B vehicle rental.
                        <br />
                        Exclusively for certified dealers.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative overflow-hidden rounded-full bg-blue-600 px-8 py-4 font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all hover:bg-blue-700"
                    >
                        <span className="relative z-10">Request Access</span>
                        <div className="absolute inset-0 -z-10 translate-y-[100%] bg-gradient-to-r from-blue-400 to-purple-500 transition-transform duration-300 group-hover:translate-y-0" />
                    </motion.button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
            >
                <div className="h-10 w-6 rounded-full border-2 border-white/30 p-1">
                    <div className="h-2 w-full rounded-full bg-white/50" />
                </div>
            </motion.div>
        </section>
    );
}
