import { useEffect, useRef } from 'react';
// eslint-disable-next-line no-unused-vars -- motion is used as <motion.div>
import { motion, useAnimation, useInView } from 'framer-motion'

// Fades and slides its content up once it scrolls into view. The defaults are the
// site-wide reveal; individual cards can pass a shorter offset, their own delay
// (for a gentle stagger) and fullWidth={false} so they keep their own width inside
// flex/grid rows.
export default function Reveal({
    children,
    delay = 0.25,
    y = 75,
    duration = 0.5,
    ease = 'easeInOut',
    fullWidth = true,
    className,
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const variants = {
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0 },
    };

    const mainControls = useAnimation(variants);

    useEffect(() => {
        if (isInView) {
            mainControls.start('visible')
        }
    }, [isInView, mainControls]);

    return (
        <motion.div
            variants={variants}
            initial="hidden"
            animate={mainControls}
            transition={{ duration, delay, ease }}
            ref={ref}
            className={className}
            style={fullWidth ? { width: '100%' } : undefined}
        >
            {children}
        </motion.div>
    );
}
