import { cn } from '@/shared/utils';

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
    return (
        <div
            className={cn(
                'rounded-xl bg-manga-surface animate-pulse',
                className
            )}
        />
    );
}

export function MangaCardSkeleton() {
    return (
        <div className="flex flex-col gap-3">
            <Skeleton className="aspect-manga w-full rounded-2xl" />
            <div className="space-y-2 px-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
            </div>
        </div>
    );
}

export function MangaGridSkeleton({ count = 12 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <MangaCardSkeleton key={i} />
            ))}
        </div>
    );
}

export function HeroSkeleton() {
    return (
        <div className="relative h-[70vh] min-h-[500px] w-full">
            <Skeleton className="absolute inset-0 rounded-none" />
            <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
                <Skeleton className="h-10 w-2/3 max-w-md" />
                <Skeleton className="h-4 w-full max-w-xl" />
                <Skeleton className="h-4 w-3/4 max-w-lg" />
                <div className="flex gap-3 pt-2">
                    <Skeleton className="h-11 w-32 rounded-xl" />
                    <Skeleton className="h-11 w-32 rounded-xl" />
                </div>
            </div>
        </div>
    );
}
