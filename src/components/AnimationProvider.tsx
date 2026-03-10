'use client';

import { LazyMotion, domAnimation } from 'framer-motion';

/**
 * Wraps the application in Framer Motion's LazyMotion to reduce initial bundle size.
 * Uses 'domAnimation' features to support whileInView, animate, and variants
 * while excluding unused layout and drag features for a smaller bundle size.
 */
export default function AnimationProvider({ children }: { children: React.ReactNode }) {
    return (
        <LazyMotion features={domAnimation}>
            {children}
        </LazyMotion>
    );
}
