import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/shared/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
        const baseStyles =
            'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-primary/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

        const variants = {
            primary:
                'bg-accent-primary hover:bg-accent-primary-hover text-white shadow-lg hover:shadow-glow active:scale-[0.98]',
            secondary:
                'bg-manga-surface hover:bg-manga-surface-hover text-text-primary border border-manga-border hover:border-accent-primary/50',
            ghost:
                'bg-transparent hover:bg-manga-surface-hover text-text-secondary hover:text-text-primary',
            danger:
                'bg-accent-tertiary/10 hover:bg-accent-tertiary/20 text-accent-tertiary border border-accent-tertiary/20',
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-sm gap-1.5',
            md: 'px-5 py-2.5 text-sm gap-2',
            lg: 'px-7 py-3 text-base gap-2.5',
        };

        return (
            <button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading && (
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                    </svg>
                )}
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';
export { Button, type ButtonProps };
