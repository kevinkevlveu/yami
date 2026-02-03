import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
}

export const GlassCard = ({ children, className = "" }: GlassCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`relative backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl rounded-2xl p-8 max-w-sm w-full mx-auto text-center ${className}`}
            style={{
                boxShadow: "0 8px 32px 0 rgba( 31, 38, 135, 0.37 )",
            }}
        >
            {children}
        </motion.div>
    );
};
