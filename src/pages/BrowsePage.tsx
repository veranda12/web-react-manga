import { MangaGrid } from '@/features/manga-list';
import { mockMangaList, mockGenres } from '@/shared/utils/mock-data';
import { useState } from 'react';
import { cn } from '@/shared/utils';

export function BrowsePage() {
    const [activeGenre, setActiveGenre] = useState<string | null>(null);

    const filteredManga = activeGenre
        ? mockMangaList.filter((m) => m.genres.some((g) => g.slug === activeGenre))
        : mockMangaList;

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6"> 
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
                        <span className="text-gradient">Browse Manga</span>
                    </h1>
                    <p className="text-text-muted">Discover manga across all genres</p>
                </div>
 
                <div className="flex flex-wrap gap-2 mb-10">
                    <button
                        onClick={() => setActiveGenre(null)}
                        className={cn(
                            'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer',
                            !activeGenre
                                ? 'bg-accent-primary text-white shadow-glow'
                                : 'bg-manga-surface hover:bg-manga-surface-hover border border-manga-border text-text-secondary hover:text-text-primary'
                        )}
                    >
                        All
                    </button>
                    {mockGenres.map((genre) => (
                        <button
                            key={genre.id}
                            onClick={() => setActiveGenre(genre.slug)}
                            className={cn(
                                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer',
                                activeGenre === genre.slug
                                    ? 'bg-accent-primary text-white shadow-glow'
                                    : 'bg-manga-surface hover:bg-manga-surface-hover border border-manga-border text-text-secondary hover:text-text-primary'
                            )}
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>
 
                <MangaGrid manga={filteredManga} />

                {filteredManga.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-text-muted text-lg">No manga found for this genre.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
