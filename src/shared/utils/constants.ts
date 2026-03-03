export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

export const MANGA_STATUS_LABELS: Record<string, string> = {
    ONGOING: 'Ongoing',
    COMPLETED: 'Completed',
    HIATUS: 'Hiatus',
};

export const MANGA_STATUS_COLORS: Record<string, string> = {
    ONGOING: 'bg-accent-success',
    COMPLETED: 'bg-accent-primary',
    HIATUS: 'bg-accent-warning',
};

export const DEFAULT_PAGE_SIZE = 20;
export const SEARCH_DEBOUNCE_MS = 300;

export const IMAGE_QUALITY = {
    THUMB: 'thumb',
    LOW: 'low',
    HD: 'hd',
} as const;

export const READER_MODES = {
    VERTICAL: 'vertical',
    HORIZONTAL: 'horizontal',
    WEBTOON: 'webtoon',
} as const;

export const BREAKPOINTS = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
} as const;
