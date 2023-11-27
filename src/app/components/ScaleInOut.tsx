import { motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

const ScaleInOut = ({ children }: { children: JSX.Element }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref)
    const control = useAnimation();

    useEffect(() => {
        if (isInView) {
            control.start("visible")
        }
    }, [isInView])



    return (
        <motion.div
            initial={{ scale: 0.1, borderRadius: '50%' }} // Initial state when the component mounts
            animate={{ scale: [0.1, 1, 0.1], borderRadius: ['50%', '2%', '50%'] }} // Animation states
            transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }} // Animation duration and repetition settings
        >
            {children}
        </motion.div>
    );
};

export default ScaleInOut