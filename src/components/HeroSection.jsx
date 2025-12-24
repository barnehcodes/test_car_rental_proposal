import { motion } from 'framer-motion';
import Button from './Button';

const HeroSection = ({
    title,
    subtitle,
    backgroundImage,
    ctaText = "Explore Fleet",
    ctaLink = "/fleet",
    overlayOpacity = 0.6,
    minHeight = "100vh"
}) => {
    return (
        <section
            className="relative flex items-center justify-center overflow-hidden"
            style={{ minHeight }}
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={backgroundImage}
                    alt="Hero Background"
                    className="w-full h-full object-cover"
                />
                <div
                    className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent"
                    style={{ opacity: overlayOpacity }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/30" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-[#D4AF37]/5 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {/* Accent Line */}
                        <div className="flex items-center mb-6">
                            <div className="w-12 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#B8860B]" />
                            <span className="ml-4 text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-medium">
                                Premium Car Rental
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                            {title.split(' ').map((word, index) => (
                                <span key={index}>
                                    {index === title.split(' ').length - 1 ? (
                                        <span className="gold-text">{word}</span>
                                    ) : (
                                        <span>{word} </span>
                                    )}
                                </span>
                            ))}
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg md:text-xl text-[#A0A0A0] leading-relaxed mb-10 max-w-xl">
                            {subtitle}
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4">
                            <Button to={ctaLink} size="lg">
                                {ctaText}
                            </Button>
                            <Button to="/contact" variant="outline" size="lg">
                                Book Now
                            </Button>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-wrap gap-12 mt-16 pt-8 border-t border-[#D4AF37]/20"
                    >
                        {[
                            { value: '50+', label: 'Luxury Vehicles' },
                            { value: '24/7', label: 'Concierge Service' },
                            { value: '5★', label: 'Customer Rating' },
                        ].map((stat, index) => (
                            <div key={index} className="text-center">
                                <p className="text-3xl font-bold gold-text mb-1">{stat.value}</p>
                                <p className="text-sm text-[#A0A0A0] uppercase tracking-wider">{stat.label}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex items-start justify-center p-2"
                >
                    <div className="w-1.5 h-3 bg-[#D4AF37] rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
