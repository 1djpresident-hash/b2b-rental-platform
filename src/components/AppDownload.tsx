'use client';

import { motion } from 'framer-motion';
import { Apple, Smartphone } from 'lucide-react';
import Image from 'next/image';

export default function AppDownload() {
    return (
        <section className="relative w-full overflow-hidden bg-[#050505] py-24">
            {/* Background Decor */}
            <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[100px]" />

            <div className="container mx-auto px-4">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-16">
                    <div className="grid items-center gap-12 md:grid-cols-2">

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
                                Manage Your Fleet <br />
                                <span className="text-gray-400">Anywhere, Anytime.</span>
                            </h2>
                            <p className="mb-8 text-lg text-gray-300">
                                Download the exclusive dealer app to browse inventory, manage rentals, and track analytics in real-time.
                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">
                                <button className="flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-3 text-black transition-transform hover:scale-105 active:scale-95">
                                    <Apple fill="black" size={24} />
                                    <div className="text-left leading-none">
                                        <div className="text-[10px] font-medium uppercase text-gray-600">Download on the</div>
                                        <div className="text-base font-bold">App Store</div>
                                    </div>
                                </button>

                                <button className="flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-transparent px-6 py-3 text-white transition-all hover:bg-white/10 hover:scale-105 active:scale-95">
                                    <Smartphone size={24} />
                                    <div className="text-left leading-none">
                                        <div className="text-[10px] font-medium uppercase text-gray-400">Get it on</div>
                                        <div className="text-base font-bold">Google Play</div>
                                    </div>
                                </button>
                            </div>
                        </motion.div>

                        {/* Phone Mockup Placeholder */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative flex justify-center"
                        >
                            <div className="relative h-[400px] w-[200px] overflow-hidden rounded-[2rem] border-4 border-gray-800 bg-[#121212] shadow-2xl md:h-[500px] md:w-[250px]">
                                {/* Screen Content */}
                                <div className="absolute inset-0 bg-gradient-to-b from-[#1544C0] to-[#050505] p-4">
                                    <div className="mb-4 flex items-center justify-between text-white">
                                        <span className="text-xs">Premium Dealer</span>
                                        <div className="h-2 w-2 rounded-full bg-green-500" />
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-32 rounded-lg bg-white/10 backdrop-blur-md" />
                                        <div className="h-16 rounded-lg bg-white/5" />
                                        <div className="h-16 rounded-lg bg-white/5" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
