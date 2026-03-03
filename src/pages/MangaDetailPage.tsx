import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ProgressiveImage, Button, Badge } from '@/shared/components/ui';
import { formatNumber, formatRelativeTime, formatDate, formatChapterNumber, cn, MANGA_STATUS_LABELS } from '@/shared/utils';
import { getMockMangaDetail, getMockLowResCover } from '@/shared/utils/mock-data';

export function MangaDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    const manga = slug ? getMockMangaDetail(slug) : undefined;

    if (!manga) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                    <h1 className="text-4xl font-bold font-display text-text-primary mb-4">Manga Not Found</h1>
                    <p className="text-text-muted mb-6">The manga you're looking for doesn't exist.</p>
                    <Link to="/">
                        <Button>Go Home</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const statusVariant = manga.status === 'ONGOING' ? 'success' : manga.status === 'COMPLETED' ? 'accent' : 'warning';

    return (
        <div className="min-h-screen">
            {/* Hero Banner */}
            <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
                <img
                    src={manga.coverImage}
                    alt=""
                    className="w-full h-full object-cover blur-sm scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-manga-bg via-manga-bg/70 to-manga-bg/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-manga-bg/80 to-transparent" />
            </div>

            {/* Manga Info */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-48 relative z-10">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Cover */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex-shrink-0"
                    >
                        <ProgressiveImage
                            src={manga.coverImage}
                            lowResSrc={getMockLowResCover(0)}
                            alt={manga.title}
                            width={600}
                            height={900}
                            className="w-48 md:w-64 rounded-2xl shadow-card-hover border-2 border-manga-border/50"
                            priority
                        />
                    </motion.div>

                    {/* Details */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="flex-1 min-w-0"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <Badge variant={statusVariant}>{MANGA_STATUS_LABELS[manga.status]}</Badge>
                            <span className="text-text-muted text-sm">by {manga.author}</span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-bold font-display mb-4 text-text-primary leading-tight">
                            {manga.title}
                        </h1>

                        {/* Stats */}
                        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
                            <span className="flex items-center gap-1.5 text-yellow-400">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="font-semibold">{manga.rating}</span>
                            </span>
                            <span className="text-text-muted">
                                <svg className="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                {formatNumber(manga.viewCount)} views
                            </span>
                            <span className="text-text-muted">{manga.chapterCount} chapters</span>
                            <span className="text-text-muted">Updated {formatRelativeTime(manga.updatedAt)}</span>
                        </div>

                        {/* Genres */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {manga.genres.map((genre) => (
                                <Link
                                    key={genre.id}
                                    to={`/browse?genre=${genre.slug}`}
                                    className="px-3 py-1.5 rounded-lg bg-manga-surface hover:bg-manga-surface-hover border border-manga-border hover:border-accent-primary/30 text-text-secondary hover:text-text-primary text-xs font-medium transition-all duration-200"
                                >
                                    {genre.name}
                                </Link>
                            ))}
                        </div>

                        {/* Synopsis */}
                        <div className="mb-8">
                            <h2 className="text-lg font-semibold text-text-primary mb-2">Synopsis</h2>
                            <p className="text-text-secondary leading-relaxed">{manga.synopsis}</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3">
                            <Button size="lg" className="shadow-glow">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Start Reading
                            </Button>
                            <Button variant="secondary" size="lg">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                </svg>
                                Bookmark
                            </Button>
                        </div>
                    </motion.div>
                </div>

                {/* Chapter List */}
                <motion.section
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-16 mb-16"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold font-display text-text-primary">
                            Chapters
                            <span className="text-text-muted text-base font-normal ml-2">({manga.chapters.length})</span>
                        </h2>
                        <Button variant="ghost" size="sm">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                            </svg>
                            Sort
                        </Button>
                    </div>

                    <div className="space-y-2">
                        {manga.chapters.slice(0, 50).map((chapter, i) => (
                            <motion.div
                                key={chapter.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + i * 0.02 }}
                            >
                                <Link
                                    to={`/manga/${manga.slug}/chapter/${chapter.number}`}
                                    className={cn(
                                        'flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200',
                                        'hover:bg-manga-surface-hover border border-transparent hover:border-manga-border',
                                        i === 0 && 'bg-accent-primary/5 border-accent-primary/20'
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-text-primary font-medium text-sm">
                                            {formatChapterNumber(chapter.number)}
                                        </span>
                                        {chapter.title && (
                                            <span className="text-text-muted text-sm">— {chapter.title}</span>
                                        )}
                                        {i === 0 && (
                                            <Badge variant="accent" size="sm">New</Badge>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-text-muted">
                                        <span>{chapter.pageCount} pages</span>
                                        <span>{formatRelativeTime(chapter.createdAt)}</span>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
