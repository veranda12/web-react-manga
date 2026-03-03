import { clsx, type ClassValue } from 'clsx';

/**
 * Utility for conditionally joining class names.
 * Uses clsx for Tailwind CSS class composition.
 */
export function cn(...inputs: ClassValue[]): string {
    return clsx(inputs);
}
