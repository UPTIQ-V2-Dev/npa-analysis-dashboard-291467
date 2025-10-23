import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { RecoveryPage } from '@/pages/RecoveryPage';
import { SettingsPage } from '@/pages/SettingsPage';

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000, // 5 minutes
            retry: 3,
            retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000)
        },
        mutations: {
            retry: 1
        }
    }
});

export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute='class'
                defaultTheme='system'
                enableSystem
                disableTransitionOnChange
            >
                <BrowserRouter>
                    <Routes>
                        <Route
                            path='/'
                            element={<AppLayout />}
                        >
                            {/* Redirect root to dashboard */}
                            <Route
                                index
                                element={
                                    <Navigate
                                        to='/dashboard'
                                        replace
                                    />
                                }
                            />

                            {/* Main application routes */}
                            <Route
                                path='dashboard'
                                element={<DashboardPage />}
                            />
                            <Route
                                path='portfolio'
                                element={<PortfolioPage />}
                            />
                            <Route
                                path='analytics'
                                element={<AnalyticsPage />}
                            />
                            <Route
                                path='recovery'
                                element={<RecoveryPage />}
                            />
                            <Route
                                path='settings'
                                element={<SettingsPage />}
                            />

                            {/* Catch all route - redirect to dashboard */}
                            <Route
                                path='*'
                                element={
                                    <Navigate
                                        to='/dashboard'
                                        replace
                                    />
                                }
                            />
                        </Route>
                    </Routes>
                </BrowserRouter>

                {/* Global toast notifications */}
                <Toaster
                    position='top-right'
                    toastOptions={{
                        duration: 4000
                    }}
                />
            </ThemeProvider>
        </QueryClientProvider>
    );
};
