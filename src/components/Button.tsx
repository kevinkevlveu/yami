import { motion } from "framer-motion";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger";
    animateType?: "none" | "wobble" | "shake";
}

export const Button = ({
    children,
    className = "",
    variant = "primary",
    animateType = "none",
    ...props
}: ButtonProps) => {
    const baseStyles =
        "px-6 py-3 rounded-full font-semibold transition-all duration-300 transform active:scale-95";

    const variants = {
        primary: "bg-white/80 hover:bg-white text-gray-800 shadow-lg hover:shadow-xl",
        secondary: "bg-black/20 hover:bg-black/30 text-white border border-white/30",
        danger: "bg-red-500/80 hover:bg-red-500 text-white shadow-red-500/30",
    };

    const animations = {
        none: {},
        wobble: {
            hover: {
                rotate: [0, -5, 5, -5, 5, 0],
                transition: { duration: 0.4 },
            },
        },
        shake: {
            hover: {
                x: [0, -5, 5, -5, 5, 0],
                transition: { duration: 0.3 },
            },
        },
    };

    return (
        <motion.button
            whileHover={animateType !== "none" ? (animations[animateType] as any).hover : { scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props as any}
        >
            {children}
        </motion.button>
    );
};
