import React, { useState, useEffect, useRef } from 'react';

/**
 * ScrollAnimation Component
 * 
 * A reusable component that provides scroll-triggered animations using the Intersection Observer API.
 * Supports directional animations (left, right, up, down) with customizable timing and thresholds.
 * 
 * @component
 * @example
 * return (
 *   <ScrollAnimation direction="left" delay={200} duration={0.8}>
 *     <div>Content to animate</div>
 *   </ScrollAnimation>
 * )
 */
const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const ScrollAnimation = ({ 
    children, 
    direction = 'up', // Animation direction: 'left', 'right', 'up', 'down', 'fade'
    delay = 0, // Delay in milliseconds before animation starts
    duration = 0.6, // Animation duration in seconds
    threshold = 0.1, // Intersection threshold (0-1)
    className = '' // Additional CSS classes
}) => {
    const [isVisible, setIsVisible] = useState(() => prefersReducedMotion());
    const elementRef = useRef(null);

    useEffect(() => {
        if (isVisible) return;

        let timerId;
        const currentElement = elementRef.current;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    timerId = setTimeout(() => {
                        setIsVisible(true);
                    }, delay);
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold,
                rootMargin: '50px'
            }
        );

        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (timerId) clearTimeout(timerId);
            if (currentElement) {
                observer.unobserve(currentElement);
            }
            observer.disconnect();
        };
    }, [delay, threshold, isVisible]);

    // Define initial transform states for each direction
    const getInitialTransform = () => {
        switch (direction) {
            case 'left':
                return '-translate-x-8';
            case 'right':
                return 'translate-x-8';
            case 'up':
                return 'translate-y-8';
            case 'down':
                return '-translate-y-8';
            case 'fade':
                return '';
            default:
                return 'translate-y-8';
        }
    };

    // Final transform state (neutral position)
    const getFinalTransform = () => {
        return 'translate-x-0 translate-y-0';
    };

    return (
        <div
            ref={elementRef}
            className={`
                transition-all ease-out
                ${isVisible 
                    ? `opacity-100 ${getFinalTransform()}` 
                    : `opacity-0 ${getInitialTransform()}`
                }
                ${className}
            `}
            style={{
                transitionDuration: `${duration}s`,
                willChange: isVisible ? 'auto' : 'transform, opacity'
            }}
        >
            {children}
        </div>
    );
};

export default ScrollAnimation;
