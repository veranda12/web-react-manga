import { useState } from 'react';
import { motion } from 'framer-motion';
import { MangaGrid } from '@/features/manga-list';
import { useDebounce } from '@/shared/hooks';
import { mockMangaList } from '@/shared/utils/mock-data';

export function SearchPage() {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 300);

    const results = debouncedQuery
        ? mockMangaList.filter((m) =>
            m.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
            m.synopsis.toLowerCase().includes(debouncedQuery.toLowerCase())
        )
        : [];

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Search Input */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto mb-12"
                >
                    <h1 className="text-3xl md:text-4xl font-bold font-display text-center mb-8">
                        <span className="text-gradient">Search Manga</span>
                    </h1>
                    <div className="relative">
                        <svg
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by title or description..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-manga-surface border border-manga-border focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 text-text-primary placeholder:text-text-muted text-lg outline-none transition-all duration-200"
                            autoFocus
                        />
                        {query && (
                            <button
                                onClick={() => setQuery('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </motion.div>

                {/* Results */}
                {debouncedQuery ? (
                    <>
                        <p className="text-text-muted text-sm mb-6">
                            {results.length} result{results.length !== 1 ? 's' : ''} for "{debouncedQuery}"
                        </p>
                        {results.length > 0 ? (
                            <MangaGrid manga={results} />
                        ) : (
                            <div className="text-center py-20">
                                <div className="text-6xl mb-4">🔍</div>
                                <p className="text-text-muted text-lg mb-2">No manga found</p>
                                <p className="text-text-muted text-sm">Try searching with different keywords</p>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📚</div>
                        <p className="text-text-muted text-lg">Start typing to search for manga</p>
                    </div>
                )}
            </div>
        </div>
    );
}
