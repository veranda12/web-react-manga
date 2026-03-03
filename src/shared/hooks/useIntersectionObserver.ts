import { useEffect, useRef, useState, type RefObject } from 'react';

interface UseIntersectionObserverOptions {
    threshold?: number | number[];
    rootMargin?: string;
    root?: Element | null;
    triggerOnce?: boolean;
}

/**
 * Custom hook for IntersectionObserver API
 * Used for lazy loading images and infinite scroll
 */
export function useIntersectionObserver<T extends Element = Element>(
    options: UseIntersectionObserverOptions = {}
): [RefObject<T | null>, boolean] {
    const { threshold = 0, rootMargin = '100px', root = null, triggerOnce = false } = options;
    const ref = useRef<T | null>(null);
    const [isIntersecting, setIsIntersecting] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                const intersecting = entry.isIntersecting;
                setIsIntersecting(intersecting);

                if (intersecting && triggerOnce) {
                    observer.unobserve(element);
                }
            },
            { threshold, rootMargin, root }
        );

        observer.observe(element);

        return () => {
            observer.unobserve(element);
        };
    }, [threshold, rootMargin, root, triggerOnce]);

    return [ref, isIntersecting];
}
