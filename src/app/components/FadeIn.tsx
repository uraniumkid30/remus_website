import { motion, useScroll, useTransform, } from 'framer-motion';
import { useEffect, useRef } from 'react';

const Reveal = ({ children }: { children: JSX.Element }) => {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['0 1', '1.33 1']
    })

    const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.7, 1])
    const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.2, 1])



    return (
        <motion.div
            ref={ref}
            style={{
                scale: scaleProgress,
                opacity: opacityProgress,
            }}
        // variants={{
        //     hidden: { opacity: 0, y: 0 },
        //     visible: { opacity: 1, y: 0 }
        // }}
        // initial="hidden"
        // animate={control}
        // transition={{ duration: 0.8 }}
        >
            {children}
        </motion.div>
    );
};

export default Reveal