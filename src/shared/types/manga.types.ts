export interface Manga {
    id: string;
    title: string;
    slug: string;
    synopsis: string;
    coverImage: string;
    status: MangaStatus;
    genres: Genre[];
    author: string;
    artist?: string;
    rating: number;
    viewCount: number;
    chapterCount: number;
    latestChapter?: number;
    createdAt: string;
    updatedAt: string;
}

export interface MangaDetail extends Manga {
    chapters: Chapter[];
}

export enum MangaStatus {
    ONGOING = 'ONGOING',
    COMPLETED = 'COMPLETED',
    HIATUS = 'HIATUS',
};

export interface Chapter {
    id: string;
    mangaId: string;
    number: number;
    title?: string;
    pageCount: number;
    createdAt: string;
}

export interface Page {
    id: string;
    chapterId: string;
    pageNumber: number;
    imageUrl: string;
    lowResUrl: string;
    thumbUrl: string;
    width: number;
    height: number;
    blurhash: string;
}

export interface Genre {
    id: string;
    name: string;
    slug: string;
}
