'use client';

import { useState } from 'react';
import { Camera, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MobileAuthPage() {
    const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
                setStatus('scanning');
                // Simulate OCR process
                setTimeout(() => setStatus('success'), 2000);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex h-screen w-full flex-col bg-black text-white">
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4">
                <h1 className="text-lg font-bold text-blue-500">AMC Rent-a-car</h1>
                <div className="text-xs text-gray-400">Employee Auth</div>
            </header>

            {/* Main Content */}
            <main className="flex flex-1 flex-col items-center justify-center px-6">

                {status === 'idle' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full max-w-sm text-center"
                    >
                        <div className="relative mb-8 aspect-[3/4] w-full overflow-hidden rounded-2xl border-2 border-dashed border-gray-700 bg-gray-900">
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-gray-500">
                                <Camera size={48} className="mb-4 text-blue-500" />
                                <p className="text-sm">Align your Employee ID within the frame</p>
                            </div>

                            {/* Camera Input Overlay */}
                            <input
                                type="file"
                                accept="image/*"
                                capture="environment"
                                onChange={handleFileUpload}
                                className="absolute inset-0 cursor-pointer opacity-0"
                            />
                        </div>

                        <p className="mb-8 text-gray-400">
                            Tap the frame to capture or upload a photo of your valid employee ID card.
                        </p>

                        <label className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-semibold text-white active:bg-blue-700">
                            <Upload size={20} />
                            Upload from Gallery
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                        </label>
                    </motion.div>
                )}

                {status === 'scanning' && (
                    <div className="flex flex-col items-center">
                        <div className="relative h-24 w-24">
                            <div className="absolute inset-0 animate-ping rounded-full bg-blue-500/20"></div>
                            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                                <Camera size={32} />
                            </div>
                        </div>
                        <p className="mt-6 text-lg font-medium animate-pulse">Scanning ID Details...</p>
                        {imagePreview && (
                            <div className="mt-8 h-48 w-32 overflow-hidden rounded-lg border border-gray-700 opacity-50">
                                <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                            </div>
                        )}
                    </div>
                )}

                {status === 'success' && (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                    >
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                            <CheckCircle size={40} />
                        </div>
                        <h2 className="mb-2 text-2xl font-bold">Verified Successfully</h2>
                        <p className="mb-8 text-gray-400">Welcome to AMC Dealer Network.</p>

                        <button
                            onClick={() => setStatus('idle')}
                            className="w-full rounded-xl bg-white py-4 font-semibold text-black"
                        >
                            Continue to Dashboard
                        </button>
                    </motion.div>
                )}

            </main>
        </div>
    );
}
