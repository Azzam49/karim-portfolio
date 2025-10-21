import { useEffect } from 'react'
import { m, useAnimation, useScroll } from "framer-motion"
import Icon from './icon.util'

const isBrowser = () => typeof window !== 'undefined'; //The approach recommended by Next.js

function scrollToTop() {
    if (!isBrowser()) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

const ScrollToTopContainerVariants = {
    hide: { opacity: 0, y: 100 },
    show: { opacity: 1, y: 0 },
};

export default function ScrollToTopButton() {
    const { scrollYProgress } = useScroll();
    const controls = useAnimation();

    useEffect(() => {
        return scrollYProgress.on('change', (latestValue) => {
            if (latestValue > 0.5) {
                controls.start('show');
            } else {
                controls.start('hide');
            }
        });
    });

    return (
        <m.button
            className="fixed bottom-0 right-0 p-10"
            variants={ScrollToTopContainerVariants}
            initial="hide"
            animate={controls}
            onClick={scrollToTop}>
            {/* <FaArrowUp /> */}
            <Icon icon={[ 'fad', 'arrow-right-to-bracket' ]} />
        </m.button>
    );
}