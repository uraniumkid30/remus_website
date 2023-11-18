import { motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';

const Reveal = ({ children }: { children: JSX.Element }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true })
    const control = useAnimation();

    useEffect(() => {
        if (isInView) {
            console.log("I am in view");
            control.start("visible")
        }
    }, [isInView])



    return (
        <motion.div
            ref={ref}
            variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 }
            }}
            initial="hidden"
            animate={control}
            transition={{ duration: 0.8 }}
        >
            {children}
        </motion.div>
    );
};

export default Reveal