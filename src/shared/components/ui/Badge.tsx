import { cn } from '@/shared/utils';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'accent';
    size?: 'sm' | 'md';
    className?: string;
}

const variantStyles = {
    default: 'bg-manga-surface-hover text-text-secondary border-manga-border',
    success: 'bg-accent-success/15 text-accent-success border-accent-success/30',
    warning: 'bg-accent-warning/15 text-accent-warning border-accent-warning/30',
    danger: 'bg-accent-tertiary/15 text-accent-tertiary border-accent-tertiary/30',
    accent: 'bg-accent-primary/15 text-accent-primary border-accent-primary/30',
};

export function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center font-medium rounded-full border',
                size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
                variantStyles[variant],
                className
            )}
        >
            {children}
        </span>
    );
}
