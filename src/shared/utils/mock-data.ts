import type { Manga, MangaDetail, Genre, Chapter } from '@/shared/types';

// ============================================
// Mock Data — Used during development
// Replace with real API calls in production
// ============================================

export const mockGenres: Genre[] = [
    { id: '1', name: 'Action', slug: 'action' },
    { id: '2', name: 'Adventure', slug: 'adventure' },
    { id: '3', name: 'Fantasy', slug: 'fantasy' },
    { id: '4', name: 'Romance', slug: 'romance' },
    { id: '5', name: 'Comedy', slug: 'comedy' },
    { id: '6', name: 'Drama', slug: 'drama' },
    { id: '7', name: 'Sci-Fi', slug: 'sci-fi' },
    { id: '8', name: 'Horror', slug: 'horror' },
    { id: '9', name: 'Slice of Life', slug: 'slice-of-life' },
    { id: '10', name: 'Mystery', slug: 'mystery' },
    { id: '11', name: 'Supernatural', slug: 'supernatural' },
    { id: '12', name: 'Martial Arts', slug: 'martial-arts' },
];

// High quality cover image URLs (using picsum for demo)
const covers = [
    'https://picsum.photos/seed/manga1/600/900',
    'https://picsum.photos/seed/manga2/600/900',
    'https://picsum.photos/seed/manga3/600/900',
    'https://picsum.photos/seed/manga4/600/900',
    'https://picsum.photos/seed/manga5/600/900',
    'https://picsum.photos/seed/manga6/600/900',
    'https://picsum.photos/seed/manga7/600/900',
    'https://picsum.photos/seed/manga8/600/900',
    'https://picsum.photos/seed/manga9/600/900',
    'https://picsum.photos/seed/manga10/600/900',
    'https://picsum.photos/seed/manga11/600/900',
    'https://picsum.photos/seed/manga12/600/900',
    'https://picsum.photos/seed/manga13/600/900',
    'https://picsum.photos/seed/manga14/600/900',
    'https://picsum.photos/seed/manga15/600/900',
    'https://picsum.photos/seed/manga16/600/900',
    'https://picsum.photos/seed/manga17/600/900',
    'https://picsum.photos/seed/manga18/600/900',
    'https://picsum.photos/seed/manga19/600/900',
    'https://picsum.photos/seed/manga20/600/900',
];

const lowResCovers = covers.map((url) => url.replace('600/900', '60/90'));

const mangaTitles = [
    'Shadow Monarch Chronicles',
    'Blade of the Celestial',
    'Neon Requiem',
    'Echoes of Eternity',
    'Crimson Tide Saga',
    'The Void Walker',
    'Dragon Heart Academy',
    'Starfall Genesis',
    'Phantom Edge',
    'Arcane Dominion',
    'Twilight Ronin',
    'Cyber Nexus',
    'Eternal Flame Warriors',
    'Moonlit Assassin',
    'Kingdom of Thorns',
    'Spirit Breaker',
    'Iron Fist Legacy',
    'Aurora Rising',
    'Blood Oath Chronicles',
    'Silent Storm',
];

const synopses = [
    'In a world where shadows hold power, one warrior rises from darkness to challenge the very gods who created him. With each battle, he grows stronger — but at what cost?',
    'A legendary blade chooses its wielder once in a millennium. When an ordinary blacksmith\'s apprentice is chosen, she must navigate a world of celestial politics and ancient wars.',
    'In the neon-lit streets of Neo Tokyo 2099, a detective with augmented vision hunts a serial killer who leaves only digital footprints and shattered dreams.',
    'When the barriers between dimensions shatter, heroes from parallel worlds must unite against an entity that feeds on the fabric of reality itself.',
    'Pirates sail a sea turned crimson by an ancient curse. Only the legendary crew of the Crimson Dawn can break the spell — if they can stop fighting each other long enough.',
    'Born between dimensions, she walks the void others fear to tread. Her mission: find the lost fragments of creation before they fall into the wrong hands.',
    'At Dragon Heart Academy, students bond with dragon spirits to gain incredible powers. But when a forbidden dragon awakens, everything changes.',
    'Humanity\'s last colony ship discovers a habitable planet, only to find it\'s already home to an ancient civilization that has been waiting for their arrival.',
    'A phantom thief with the power to cut through dimensions. A detective with the ability to freeze time. Their game of cat and mouse spans reality itself.',
    'In a world where magic flows through technology, one girl discovers she can manipulate both — making her either the world\'s savior or its greatest threat.',
];

export const mockMangaList: Manga[] = mangaTitles.map((title, i) => ({
    id: `manga-${i + 1}`,
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    synopsis: synopses[i % synopses.length],
    coverImage: covers[i % covers.length],
    status: i % 3 === 0 ? 'ONGOING' : i % 3 === 1 ? 'COMPLETED' : 'ONGOING',
    genres: [mockGenres[i % mockGenres.length], mockGenres[(i + 3) % mockGenres.length]],
    author: `Author ${i + 1}`,
    artist: i % 2 === 0 ? `Artist ${i + 1}` : undefined,
    rating: Number((3.5 + Math.random() * 1.5).toFixed(1)),
    viewCount: Math.floor(10000 + Math.random() * 990000),
    chapterCount: Math.floor(10 + Math.random() * 300),
    latestChapter: Math.floor(10 + Math.random() * 300),
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
}) as Manga);

export function getMockMangaDetail(slug: string): MangaDetail | undefined {
    const manga = mockMangaList.find((m) => m.slug === slug);
    if (!manga) return undefined;

    const chapters: Chapter[] = Array.from({ length: manga.chapterCount }, (_, i) => ({
        id: `chapter-${manga.id}-${i + 1}`,
        mangaId: manga.id,
        number: i + 1,
        title: i % 5 === 0 ? `The Beginning of Chapter ${i + 1}` : undefined,
        pageCount: Math.floor(15 + Math.random() * 25),
        createdAt: new Date(Date.now() - (manga.chapterCount - i) * 7 * 24 * 60 * 60 * 1000).toISOString(),
    }));

    return { ...manga, chapters: chapters.reverse() };
}

export function getMockChapterPages(chapterId: string) {
    const pageCount = Math.floor(15 + Math.random() * 25);
    return Array.from({ length: pageCount }, (_, i) => ({
        id: `page-${chapterId}-${i + 1}`,
        chapterId,
        pageNumber: i + 1,
        imageUrl: `https://picsum.photos/seed/${chapterId}-${i}/800/1200`,
        lowResUrl: `https://picsum.photos/seed/${chapterId}-${i}/80/120`,
        thumbUrl: `https://picsum.photos/seed/${chapterId}-${i}/20/30`,
        width: 800,
        height: 1200,
        blurhash: 'LEHV6nWB2yk8pyo0adR*.7kCMdnj',
    }));
}

export function getMockLowResCover(index: number): string {
    return lowResCovers[index % lowResCovers.length];
}
