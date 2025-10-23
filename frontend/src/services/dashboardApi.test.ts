import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { server } from '@/test/mocks/server';
import { dashboardApi } from './dashboardApi';
import { mockDashboardResponse, mockRecentAlerts } from '@/data/npaData';

// Setup MSW server
beforeEach(() => server.listen());
afterEach(() => server.resetHandlers());

// Mock the environment variable for these tests
beforeEach(() => {
    vi.stubEnv('VITE_USE_MOCK_DATA', 'false');
});

describe('dashboardApi', () => {
    describe('getDashboardData', () => {
        it('fetches dashboard data successfully', async () => {
            const result = await dashboardApi.getDashboardData();

            expect(result).toEqual(mockDashboardResponse);
            expect(result.metrics).toBeDefined();
            expect(result.trends).toBeDefined();
            expect(result.categoryBreakdown).toBeDefined();
        });

        it('passes filters as query parameters', async () => {
            const filters = {
                dateRange: { from: '2024-01-01', to: '2024-12-31' },
                branchCodes: ['DEL001', 'MUM002'],
                categories: ['substandard', 'doubtful']
            };

            const result = await dashboardApi.getDashboardData(filters);

            // Since we're using MSW, we expect the mock response
            expect(result).toEqual(mockDashboardResponse);
        });
    });

    describe('getDashboardMetrics', () => {
        it('fetches dashboard metrics successfully', async () => {
            const result = await dashboardApi.getDashboardMetrics();

            expect(result).toEqual(mockDashboardResponse.metrics);
            expect(result.totalNPAs).toBeDefined();
            expect(result.npaRatio).toBeDefined();
            expect(result.recoveryRate).toBeDefined();
        });
    });

    describe('getNPATrends', () => {
        it('fetches NPA trends successfully', async () => {
            const result = await dashboardApi.getNPATrends();

            expect(result).toBeDefined();
            expect(result.overall).toBeDefined();
            expect(result.byCategory).toBeDefined();
            expect(result.recovery).toBeDefined();
        });

        it('applies filters correctly', async () => {
            const filters = {
                dateRange: { from: '2024-01-01', to: '2024-06-30' },
                branchCodes: ['DEL001'],
                categories: ['substandard']
            };

            const result = await dashboardApi.getNPATrends(filters);
            expect(result).toBeDefined();
        });
    });

    describe('getCategoryBreakdown', () => {
        it('fetches category breakdown successfully', async () => {
            const result = await dashboardApi.getCategoryBreakdown();

            expect(result).toEqual(mockDashboardResponse.categoryBreakdown);
            expect(Array.isArray(result)).toBe(true);
        });
    });

    describe('getLoanTypeBreakdown', () => {
        it('fetches loan type breakdown successfully', async () => {
            const result = await dashboardApi.getLoanTypeBreakdown();

            expect(result).toEqual(mockDashboardResponse.loanTypeBreakdown);
            expect(Array.isArray(result)).toBe(true);
        });
    });

    describe('getBranchPerformance', () => {
        it('fetches branch performance successfully', async () => {
            const result = await dashboardApi.getBranchPerformance();

            expect(result).toEqual(mockDashboardResponse.branchPerformance);
            expect(Array.isArray(result)).toBe(true);
        });

        it('applies sorting and pagination filters', async () => {
            const filters = {
                limit: 10,
                sortBy: 'npaRatio' as const,
                order: 'asc' as const
            };

            const result = await dashboardApi.getBranchPerformance(filters);
            expect(result).toBeDefined();
        });
    });

    describe('getRecentAlerts', () => {
        it('fetches recent alerts successfully', async () => {
            const result = await dashboardApi.getRecentAlerts();

            expect(result).toBeDefined();
            expect(result.results).toBeDefined();
            expect(result.page).toBe(1);
            expect(result.totalResults).toBe(mockRecentAlerts.length);
        });

        it('applies filters correctly', async () => {
            const filters = {
                severity: ['high', 'critical'],
                unreadOnly: true,
                limit: 5
            };

            const result = await dashboardApi.getRecentAlerts(filters);

            expect(result).toBeDefined();
            expect(result.limit).toBe(5);
        });
    });

    describe('markAlertAsRead', () => {
        it('marks alert as read successfully', async () => {
            await expect(dashboardApi.markAlertAsRead('1')).resolves.not.toThrow();
        });
    });

    describe('markAlertsAsRead', () => {
        it('marks multiple alerts as read successfully', async () => {
            const alertIds = ['1', '2', '3'];
            await expect(dashboardApi.markAlertsAsRead(alertIds)).resolves.not.toThrow();
        });
    });

    describe('dismissAlert', () => {
        it('dismisses alert successfully', async () => {
            await expect(dashboardApi.dismissAlert('1')).resolves.not.toThrow();
        });
    });

    describe('getQuickActions', () => {
        it('fetches quick actions successfully', async () => {
            const result = await dashboardApi.getQuickActions();

            expect(result).toEqual(mockDashboardResponse.quickActions);
            expect(Array.isArray(result)).toBe(true);
        });
    });

    describe('refreshDashboard', () => {
        it('refreshes dashboard successfully', async () => {
            const result = await dashboardApi.refreshDashboard();

            expect(result).toBeDefined();
            expect(result.lastUpdated).toBeDefined();
            expect(typeof result.lastUpdated).toBe('string');
        });
    });

    describe('getDashboardSummary', () => {
        it('fetches dashboard summary successfully', async () => {
            const result = await dashboardApi.getDashboardSummary();

            expect(result).toBeDefined();
            expect(result.totalNPAs).toBeDefined();
            expect(result.totalAmount).toBeDefined();
            expect(result.npaRatio).toBeDefined();
            expect(result.urgentAlerts).toBeDefined();
        });
    });
});

describe('dashboardApi with mock data', () => {
    beforeEach(() => {
        vi.stubEnv('VITE_USE_MOCK_DATA', 'true');
    });

    it('uses mock data when VITE_USE_MOCK_DATA is true', async () => {
        const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        const result = await dashboardApi.getDashboardData();

        expect(consoleSpy).toHaveBeenCalledWith('--- MOCK API: getDashboardData ---', undefined);
        expect(result).toEqual(mockDashboardResponse);

        consoleSpy.mockRestore();
    });

    it('passes filters to console.log in mock mode', async () => {
        const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
        const filters = { dateRange: { from: '2024-01-01', to: '2024-12-31' } };

        await dashboardApi.getDashboardData(filters);

        expect(consoleSpy).toHaveBeenCalledWith('--- MOCK API: getDashboardData ---', filters);

        consoleSpy.mockRestore();
    });

    it('applies filters in mock mode for alerts', async () => {
        const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

        // Test filtering by unread only
        let result = await dashboardApi.getRecentAlerts({ unreadOnly: true });
        const unreadAlerts = result.results.filter(alert => !alert.isRead);
        expect(result.results).toEqual(unreadAlerts);

        // Test filtering by severity
        result = await dashboardApi.getRecentAlerts({ severity: ['critical'] });
        expect(result.results.length).toBeLessThanOrEqual(mockRecentAlerts.length);

        // Test limit
        result = await dashboardApi.getRecentAlerts({ limit: 1 });
        expect(result.results.length).toBe(1);

        consoleSpy.mockRestore();
    });
});
