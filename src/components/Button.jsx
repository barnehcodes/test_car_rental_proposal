import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    href,
    to,
    onClick,
    className = '',
    icon,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center font-semibold uppercase tracking-wider transition-all duration-300 rounded";

    const variants = {
        primary: "bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black hover:from-[#E5C76B] hover:to-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/30",
        outline: "border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black",
        ghost: "text-[#D4AF37] hover:bg-[#D4AF37]/10",
        white: "bg-white text-black hover:bg-[#D0D0D0]",
    };

    const sizes = {
        sm: "px-4 py-2 text-xs",
        md: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    const buttonClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    const content = (
        <>
            {icon && <span className="mr-2">{icon}</span>}
            {children}
        </>
    );

    const MotionComponent = motion.create ? motion.create('button') : motion.button;

    if (to) {
        return (
            <Link to={to}>
                <motion.span
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={buttonClasses}
                    {...props}
                >
                    {content}
                </motion.span>
            </Link>
        );
    }

    if (href) {
        return (
            <motion.a
                href={href}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={buttonClasses}
                {...props}
            >
                {content}
            </motion.a>
        );
    }

    return (
        <MotionComponent
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={buttonClasses}
            {...props}
        >
            {content}
        </MotionComponent>
    );
};

export default Button;
