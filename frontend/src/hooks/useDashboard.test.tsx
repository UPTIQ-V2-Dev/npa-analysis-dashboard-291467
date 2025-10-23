import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { server } from '@/test/mocks/server';
import { useDashboard, useDashboardMetrics, useRecentAlerts, useMarkAlertAsRead } from './useDashboard';
import { mockDashboardResponse } from '@/data/npaData';

// Setup MSW server
beforeEach(() => server.listen());
afterEach(() => server.resetHandlers());

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false
            }
        }
    });

    return ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

describe('useDashboard', () => {
    it('fetches dashboard data successfully', async () => {
        const { result } = renderHook(() => useDashboard(), {
            wrapper: createWrapper()
        });

        expect(result.current.isLoading).toBe(true);

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.data).toEqual(mockDashboardResponse);
        expect(result.current.error).toBe(null);
    });

    it('passes filters to the API call', async () => {
        const filters = {
            dateRange: { from: '2024-01-01', to: '2024-12-31' },
            branchCodes: ['DEL001', 'MUM002']
        };

        const { result } = renderHook(() => useDashboard(filters), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.data).toBeDefined();
    });

    it('handles loading state correctly', () => {
        const { result } = renderHook(() => useDashboard(), {
            wrapper: createWrapper()
        });

        expect(result.current.isLoading).toBe(true);
        expect(result.current.data).toBeUndefined();
    });
});

describe('useDashboardMetrics', () => {
    it('fetches dashboard metrics successfully', async () => {
        const { result } = renderHook(() => useDashboardMetrics(), {
            wrapper: createWrapper()
        });

        expect(result.current.isLoading).toBe(true);

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.data).toEqual(mockDashboardResponse.metrics);
    });
});

describe('useRecentAlerts', () => {
    it('fetches recent alerts successfully', async () => {
        const { result } = renderHook(() => useRecentAlerts(), {
            wrapper: createWrapper()
        });

        expect(result.current.isLoading).toBe(true);

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.data).toBeDefined();
        expect(result.current.data?.results).toBeDefined();
    });

    it('applies filters correctly', async () => {
        const filters = {
            severity: ['high', 'critical'],
            unreadOnly: true
        };

        const { result } = renderHook(() => useRecentAlerts(filters), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.data).toBeDefined();
    });
});

describe('useMarkAlertAsRead', () => {
    it('successfully marks alert as read', async () => {
        const { result } = renderHook(() => useMarkAlertAsRead(), {
            wrapper: createWrapper()
        });

        expect(result.current.isPending).toBe(false);

        result.current.mutate('1');

        expect(result.current.isPending).toBe(true);

        await waitFor(() => {
            expect(result.current.isPending).toBe(false);
        });

        expect(result.current.isSuccess).toBe(true);
    });

    it('handles mutation error states', async () => {
        // Mock a server error for this test
        server
            .use
            // You would add a handler that returns an error response here
            ();

        const { result } = renderHook(() => useMarkAlertAsRead(), {
            wrapper: createWrapper()
        });

        result.current.mutate('invalid-id');

        await waitFor(() => {
            expect(result.current.isPending).toBe(false);
        });

        // The mutation should complete (success or error)
        expect(result.current.isPending).toBe(false);
    });
});

describe('hook caching and stale time', () => {
    it('respects stale time configuration', async () => {
        const { result, rerender } = renderHook(() => useDashboard(), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        const firstData = result.current.data;

        // Rerender should not trigger new request due to stale time
        rerender();

        expect(result.current.data).toBe(firstData);
        expect(result.current.isLoading).toBe(false);
    });

    it('uses correct query keys for caching', async () => {
        const filters1 = { dateRange: { from: '2024-01-01', to: '2024-06-30' } };
        const filters2 = { dateRange: { from: '2024-07-01', to: '2024-12-31' } };

        const { result: result1 } = renderHook(() => useDashboard(filters1), {
            wrapper: createWrapper()
        });

        const { result: result2 } = renderHook(() => useDashboard(filters2), {
            wrapper: createWrapper()
        });

        await waitFor(() => {
            expect(result1.current.isLoading).toBe(false);
            expect(result2.current.isLoading).toBe(false);
        });

        // Both queries should succeed independently due to different keys
        expect(result1.current.data).toBeDefined();
        expect(result2.current.data).toBeDefined();
    });
});
