import { useEffect, useRef } from 'react';
import * as anime from 'animejs';

// Fade in from bottom animation
export const useFadeInUp = (delay = 0) => {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            anime({
                targets: ref.current,
                opacity: [0, 1],
                translateY: [40, 0],
                duration: 800,
                delay: delay,
                easing: 'easeOutCubic',
            });
        }
    }, [delay]);

    return ref;
};

// Stagger animation for children
export const useStaggerAnimation = (selector, delay = 0) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            const elements = containerRef.current.querySelectorAll(selector);
            anime({
                targets: elements,
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 600,
                delay: anime.stagger(100, { start: delay }),
                easing: 'easeOutCubic',
            });
        }
    }, [selector, delay]);

    return containerRef;
};

// Smooth counter animation
export const useCountUp = (endValue, duration = 2000) => {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            const obj = { count: 0 };
            anime({
                targets: obj,
                count: endValue,
                duration: duration,
                easing: 'easeOutExpo',
                round: 1,
                update: () => {
                    if (ref.current) {
                        ref.current.textContent = obj.count;
                    }
                },
            });
        }
    }, [endValue, duration]);

    return ref;
};

// Scroll-triggered animation
export const useScrollAnimation = (animationConfig) => {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        anime({
                            targets: ref.current,
                            ...animationConfig,
                            easing: animationConfig.easing || 'easeOutCubic',
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [animationConfig]);

    return ref;
};

// Animate element on hover
export const createHoverAnimation = (element, scaleValue = 1.02) => {
    return {
        onMouseEnter: () => {
            anime({
                targets: element,
                scale: scaleValue,
                duration: 300,
                easing: 'easeOutCubic',
            });
        },
        onMouseLeave: () => {
            anime({
                targets: element,
                scale: 1,
                duration: 300,
                easing: 'easeOutCubic',
            });
        },
    };
};

// Luxury shimmer effect
export const useShimmerEffect = () => {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            anime({
                targets: ref.current,
                backgroundPosition: ['-200% 0', '200% 0'],
                duration: 2000,
                easing: 'linear',
                loop: true,
            });
        }
    }, []);

    return ref;
};

export default {
    useFadeInUp,
    useStaggerAnimation,
    useCountUp,
    useScrollAnimation,
    createHoverAnimation,
    useShimmerEffect,
};
