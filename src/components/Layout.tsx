import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface LayoutProps {
    children: ReactNode;
    phase: "annoying" | "transition" | "emotional" | "final";
}

export const Layout = ({ children, phase }: LayoutProps) => {
    const gradients = {
        annoying: "from-pink-300 via-purple-300 to-indigo-400",
        transition: "from-gray-900 via-purple-900 to-gray-900", // Darkening
        emotional: "from-rose-100 via-orange-100 to-amber-100", // Warm, nostalgic
        final: "from-slate-900 via-pink-900 to-slate-900", // Dramatic, focused
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden font-sans">
            {/* Animated Background */}
            <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${gradients[phase]}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            />

            {/* Floating Blobs (Decoration) */}
            <motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-96 h-96 bg-white/30 rounded-full mix-blend-overlay filter blur-3xl opacity-50"
            />
            <motion.div
                animate={{
                    x: [0, -100, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.5, 1],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full mix-blend-overlay filter blur-3xl opacity-50"
            />

            {/* Content Container */}
            <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
                {children}
            </div>
        </div>
    );
};
