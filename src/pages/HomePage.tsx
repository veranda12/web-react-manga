import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MangaGrid } from '@/features/manga-list';
import { Button, Badge } from '@/shared/components/ui';
import { formatNumber, MANGA_STATUS_LABELS } from '@/shared/utils';
import { mockMangaList, mockGenres } from '@/shared/utils/mock-data';

const featuredManga = mockMangaList.slice(0, 5);
const HERO_INTERVAL = 6000;

export function HomePage() {
    const [activeHero, setActiveHero] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveHero((prev) => (prev + 1) % featuredManga.length);
        }, HERO_INTERVAL);
        return () => clearInterval(timer);
    }, []);

    const currentManga = featuredManga[activeHero];

    return (
        <div className="min-h-screen"> 
            <section className="relative h-[80vh] min-h-[600px] max-h-[900px] w-full overflow-hidden"> 
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeHero}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="absolute inset-0"
                    >
                        <img
                            src={currentManga.coverImage}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </AnimatePresence>
 
                <div className="absolute inset-0 bg-gradient-to-r from-manga-bg via-manga-bg/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-manga-bg via-transparent to-manga-bg/30" />
 
                <div className="absolute inset-0 flex items-end">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 md:pb-20 w-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeHero}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.6, ease: 'easeOut' }}
                                className="max-w-2xl"
                            > 
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="flex items-center gap-3 mb-4"
                                >
                                    <span className="text-xs font-bold tracking-widest uppercase text-accent-primary">
                                        ★ Featured
                                    </span>
                                    <Badge
                                        variant={currentManga.status === 'ONGOING' ? 'success' : 'accent'}
                                        size="sm"
                                    >
                                        {MANGA_STATUS_LABELS[currentManga.status]}
                                    </Badge>
                                </motion.div>
 
                                <h1 className="text-4xl md:text-6xl font-bold font-display leading-tight mb-4">
                                    <span className="text-gradient">{currentManga.title}</span>
                                </h1>
 
                                <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6 line-clamp-3">
                                    {currentManga.synopsis}
                                </p>
 
                                <div className="flex items-center gap-4 mb-8 text-sm text-text-muted">
                                    <span className="flex items-center gap-1.5">
                                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        {currentManga.rating}
                                    </span>
                                    <span>•</span>
                                    <span>{formatNumber(currentManga.viewCount)} views</span>
                                    <span>•</span>
                                    <span>{currentManga.chapterCount} chapters</span>
                                </div> 
                                <div className="flex items-center gap-3">
                                    <Link to={`/manga/${currentManga.slug}`}>
                                        <Button size="lg" className="shadow-glow">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                            Start Reading
                                        </Button>
                                    </Link>
                                    <Link to={`/manga/${currentManga.slug}`}>
                                        <Button variant="secondary" size="lg">
                                            View Details
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        </AnimatePresence>
 
                        <div className="flex items-center gap-2 mt-8">
                            {featuredManga.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveHero(i)}
                                    className={`h-1 rounded-full transition-all duration-500 ${i === activeHero
                                        ? 'w-8 bg-accent-primary'
                                        : 'w-4 bg-text-muted/30 hover:bg-text-muted/50'
                                        }`}
                                    aria-label={`Show featured manga ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
 
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
                    <button className="px-4 py-2 rounded-full bg-accent-primary text-white text-sm font-medium whitespace-nowrap transition-all duration-200 hover:shadow-glow cursor-pointer">
                        All
                    </button>
                    {mockGenres.slice(0, 10).map((genre) => (
                        <button
                            key={genre.id}
                            className="px-4 py-2 rounded-full bg-manga-surface hover:bg-manga-surface-hover border border-manga-border hover:border-accent-primary/30 text-text-secondary hover:text-text-primary text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer"
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>
            </section>
 
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
                <MangaGrid
                    manga={mockMangaList.slice(0, 12)}
                    title="🔥 Popular Now"
                    subtitle="Most read manga this week"
                />
            </section>
 
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
                <MangaGrid
                    manga={mockMangaList.slice(5, 17)}
                    title="⚡ Latest Updates"
                    subtitle="Recently updated chapters"
                />
            </section> 
            <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
                <MangaGrid
                    manga={mockMangaList.slice(10, 20)}
                    title="✨ New Arrivals"
                    subtitle="Fresh manga added to our collection"
                />
            </section>
 
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/10 via-accent-secondary/5 to-accent-tertiary/10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative">
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                            <span className="text-gradient">Discover Your Next Favorite Manga</span>
                        </h2>
                        <p className="text-text-secondary mb-8">
                            Browse through hundreds of titles across all genres. New chapters added daily.
                        </p>
                        <Link to="/browse">
                            <Button size="lg" className="shadow-glow">
                                Browse All Manga
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
