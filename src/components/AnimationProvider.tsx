'use client';

import { LazyMotion, domAnimation } from 'framer-motion';

/**
 * Wraps the application in Framer Motion's LazyMotion to reduce initial bundle size.
 * Uses 'domAnimation' features to support standard animations while excluding layout and drag features
 * to reduce bundle size.
 * ⚡ Bolt: Reduces bundle size by excluding layout/drag features not critical to core UX.
 */
export default function AnimationProvider({ children }: { children: React.ReactNode }) {
    return (
        <LazyMotion features={domAnimation}>
            {children}
        </LazyMotion>
    );
}
