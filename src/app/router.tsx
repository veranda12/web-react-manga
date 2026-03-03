import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '@/shared/components/layout';
import { HomePage } from '@/pages/HomePage';
import { BrowsePage } from '@/pages/BrowsePage';
import { MangaDetailPage } from '@/pages/MangaDetailPage';
import { SearchPage } from '@/pages/SearchPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <HomePage />,
            },
            {
                path: '/browse',
                element: <BrowsePage />,
            },
            {
                path: '/popular',
                element: <BrowsePage />,
            },
            {
                path: '/latest',
                element: <BrowsePage />,
            },
            {
                path: '/manga/:slug',
                element: <MangaDetailPage />,
            },
            {
                path: '/search',
                element: <SearchPage />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
