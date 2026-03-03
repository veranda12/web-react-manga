import { MangaCard } from './MangaCard';
import { MangaGridSkeleton } from '@/shared/components/ui';
import type { Manga } from '@/shared/types';

interface MangaGridProps {
    manga: Manga[];
    isLoading?: boolean;
    title?: string;
    subtitle?: string;
}

export function MangaGrid({ manga, isLoading, title, subtitle }: MangaGridProps) {
    return (
        <section className="w-full">
            {/* Section Header */}
            {title && (
                <div className="flex items-end justify-between mb-6 md:mb-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold font-display text-text-primary">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-text-muted text-sm mt-1">{subtitle}</p>
                        )}
                    </div>
                </div>
            )}

            {/* Grid */}
            {isLoading ? (
                <MangaGridSkeleton />
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                    {manga.map((m, i) => (
                        <MangaCard key={m.id} manga={m} index={i} priority={i < 6} />
                    ))}
                </div>
            )}
        </section>
    );
}
