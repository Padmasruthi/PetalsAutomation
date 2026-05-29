import { useEffect, useRef } from 'react';
import AboutHero from '../components/modules/AboutHero';
import '../styles/aboutus.css';

export default function AboutUsPage() {
    const revealElements = useRef([]);

    useEffect(() => {
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const handleReveal = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('ptl-revealed');
                    observer.unobserve(entry.target);
                }
            });
        };

        const observer = new IntersectionObserver(handleReveal, observerOptions);

        const currentElements = revealElements.current;
        currentElements.forEach(el => {
            if (el) observer.observe(el);
        });

        return () => {
            currentElements.forEach(el => {
                if (el) observer.unobserve(el);
            });
        };
    }, []);

    const addToRevealRefs = (el) => {
        if (el && !revealElements.current.includes(el)) {
            revealElements.current.push(el);
        }
    };

    return (
        <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pb-24 relative z-10">

            <AboutHero revealRef={addToRevealRefs} />
        </section>
    );
}