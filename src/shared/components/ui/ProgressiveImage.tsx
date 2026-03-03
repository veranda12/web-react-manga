import { useState, useCallback } from 'react';
import { useIntersectionObserver } from '@/shared/hooks';
import { cn } from '@/shared/utils';

interface ProgressiveImageProps {
    src: string;
    lowResSrc?: string;
    blurhash?: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
    imgClassName?: string;
    priority?: boolean;
}

type LoadState = 'idle' | 'low' | 'loaded';

/**
 * Progressive Image component with blur-up loading strategy
 * Phase 1: BlurHash/CSS gradient placeholder (instant)
 * Phase 2: Low resolution image with blur (fast)
 * Phase 3: Full HD image with smooth crossfade
 */
export function ProgressiveImage({
    src,
    lowResSrc,
    blurhash: _blurhash,
    alt,
    width,
    height,
    className,
    imgClassName,
    priority = false,
}: ProgressiveImageProps) {
    const [loadState, setLoadState] = useState<LoadState>('idle');
    const [ref, isInView] = useIntersectionObserver<HTMLDivElement>({
        rootMargin: '200px',
        triggerOnce: true,
    });

    const shouldLoad = priority || isInView;

    const handleLowResLoad = useCallback(() => {
        setLoadState('low');
    }, []);

    const handleHdLoad = useCallback(() => {
        setLoadState('loaded');
    }, []);

    const aspectRatio = width && height ? width / height : 2 / 3;

    return (
        <div
            ref={ref}
            className={cn('relative overflow-hidden bg-manga-surface', className)}
            style={{ aspectRatio }}
        >
            {/* Phase 1: Gradient Placeholder */}
            <div
                className={cn(
                    'absolute inset-0 bg-gradient-to-br from-manga-surface via-manga-card to-manga-surface-hover transition-opacity duration-500',
                    loadState !== 'idle' ? 'opacity-0' : 'opacity-100'
                )}
            />

            {/* Phase 2: Low Resolution Image */}
            {shouldLoad && lowResSrc && (
                <img
                    src={lowResSrc}
                    alt=""
                    aria-hidden
                    onLoad={handleLowResLoad}
                    className={cn(
                        'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
                        loadState === 'idle' ? 'opacity-0' : 'opacity-100',
                        loadState !== 'loaded' ? 'blur-sm scale-105' : 'blur-0 scale-100',
                        imgClassName
                    )}
                />
            )}

            {/* Phase 3: HD Image */}
            {shouldLoad && (
                <img
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    loading={priority ? 'eager' : 'lazy'}
                    onLoad={handleHdLoad}
                    className={cn(
                        'absolute inset-0 w-full h-full object-cover transition-all duration-500',
                        loadState === 'loaded' ? 'opacity-100' : 'opacity-0',
                        imgClassName
                    )}
                />
            )}

            {/* Shimmer overlay while loading */}
            {loadState !== 'loaded' && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer bg-[length:200%_100%]" />
            )}
        </div>
    );
}
