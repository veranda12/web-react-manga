import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/shared/components/ui';

export function NotFoundPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-md"
            >
                <div className="text-8xl md:text-9xl font-bold font-display text-gradient mb-6">404</div>
                <h1 className="text-2xl font-bold font-display text-text-primary mb-3">Page Not Found</h1>
                <p className="text-text-muted mb-8">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link to="/">
                    <Button size="lg" className="shadow-glow">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Go Home
                    </Button>
                </Link>
            </motion.div>
        </div>
    );
}
