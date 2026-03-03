import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ProgressiveImage, Badge } from '@/shared/components/ui';
import { formatNumber, formatRelativeTime, cn, MANGA_STATUS_LABELS } from '@/shared/utils';
import { getMockLowResCover } from '@/shared/utils/mock-data';
import type { Manga } from '@/shared/types';

interface MangaCardProps {
    manga: Manga;
    index: number;
    priority?: boolean;
}

export function MangaCard({ manga, index, priority = false }: MangaCardProps) {
    const statusVariant = manga.status === 'ONGOING' ? 'success' : manga.status === 'COMPLETED' ? 'accent' : 'warning';

    return (
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
            whileHover={{ y: -4 }}
            className="group"
        >
            <Link to={`/manga/${manga.slug}`} className="block">
                {/* Cover Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-card group-hover:shadow-card-hover transition-shadow duration-300">
                    <ProgressiveImage
                        src={manga.coverImage}
                        lowResSrc={getMockLowResCover(index)}
                        alt={manga.title}
                        width={600}
                        height={900}
                        className="aspect-manga"
                        priority={priority}
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Status Badge */}
                    <div className="absolute top-2 left-2">
                        <Badge variant={statusVariant} size="sm">
                            {MANGA_STATUS_LABELS[manga.status]}
                        </Badge>
                    </div>

                    {/* Rating */}
                    <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 text-xs font-medium">
                        <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-yellow-100">{manga.rating}</span>
                    </div>

                    {/* Bottom Info on Hover */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-1 group-hover:translate-y-0">
                        <div className="flex items-center justify-between text-xs text-white/80">
                            <span className="flex items-center gap-1">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                {formatNumber(manga.viewCount)}
                            </span>
                            <span>{manga.chapterCount} chapters</span>
                        </div>
                    </div>
                </div>

                {/* Title & Meta */}
                <div className="mt-3 px-1">
                    <h3
                        className={cn(
                            'font-semibold text-sm text-text-primary group-hover:text-accent-primary transition-colors duration-200 line-clamp-2 leading-snug'
                        )}
                    >
                        {manga.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1.5 text-xs text-text-muted">
                        <span>Ch. {manga.latestChapter}</span>
                        <span>•</span>
                        <span>{formatRelativeTime(manga.updatedAt)}</span>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
