import { api } from '@/lib/api';
import { mockApiDelay } from '@/lib/utils';
import type { DashboardResponse, DashboardFilters } from '@/types/dashboard';
import type { PaginatedResponse } from '@/types/api';
import { mockDashboardResponse, mockRecentAlerts, mockNPATrendData } from '@/data/npaData';

export const dashboardApi = {
    /**
     * Get comprehensive dashboard data
     */
    getDashboardData: async (filters?: DashboardFilters): Promise<DashboardResponse> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getDashboardData ---', filters);
            await mockApiDelay();
            return mockDashboardResponse;
        }

        const response = await api.get('/dashboard', {
            params: filters
        });
        return response.data;
    },

    /**
     * Get dashboard metrics only
     */
    getDashboardMetrics: async (filters?: DashboardFilters) => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getDashboardMetrics ---', filters);
            await mockApiDelay();
            return mockDashboardResponse.metrics;
        }

        const response = await api.get('/dashboard/metrics', {
            params: filters
        });
        return response.data;
    },

    /**
     * Get NPA trend data
     */
    getNPATrends: async (filters?: {
        dateRange?: { from: string; to: string };
        branchCodes?: string[];
        categories?: string[];
    }) => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getNPATrends ---', filters);
            await mockApiDelay();
            return mockNPATrendData;
        }

        const response = await api.get('/dashboard/trends', {
            params: filters
        });
        return response.data;
    },

    /**
     * Get category breakdown data
     */
    getCategoryBreakdown: async (filters?: DashboardFilters) => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getCategoryBreakdown ---', filters);
            await mockApiDelay();
            return mockDashboardResponse.categoryBreakdown;
        }

        const response = await api.get('/dashboard/category-breakdown', {
            params: filters
        });
        return response.data;
    },

    /**
     * Get loan type breakdown data
     */
    getLoanTypeBreakdown: async (filters?: DashboardFilters) => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getLoanTypeBreakdown ---', filters);
            await mockApiDelay();
            return mockDashboardResponse.loanTypeBreakdown;
        }

        const response = await api.get('/dashboard/loan-type-breakdown', {
            params: filters
        });
        return response.data;
    },

    /**
     * Get branch performance data
     */
    getBranchPerformance: async (filters?: {
        limit?: number;
        sortBy?: 'npaRatio' | 'recoveryRate' | 'totalAmount';
        order?: 'asc' | 'desc';
    }) => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getBranchPerformance ---', filters);
            await mockApiDelay();
            return mockDashboardResponse.branchPerformance;
        }

        const response = await api.get('/dashboard/branch-performance', {
            params: filters
        });
        return response.data;
    },

    /**
     * Get recent alerts
     */
    getRecentAlerts: async (filters?: {
        limit?: number;
        severity?: string[];
        type?: string[];
        unreadOnly?: boolean;
    }): Promise<PaginatedResponse<(typeof mockRecentAlerts)[0]>> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getRecentAlerts ---', filters);
            await mockApiDelay();

            let filteredAlerts = [...mockRecentAlerts];

            if (filters?.unreadOnly) {
                filteredAlerts = filteredAlerts.filter(alert => !alert.isRead);
            }

            if (filters?.severity?.length) {
                filteredAlerts = filteredAlerts.filter(alert => filters.severity!.includes(alert.severity));
            }

            if (filters?.type?.length) {
                filteredAlerts = filteredAlerts.filter(alert => filters.type!.includes(alert.type));
            }

            const limit = filters?.limit || 10;
            const paginatedAlerts = filteredAlerts.slice(0, limit);

            return {
                results: paginatedAlerts,
                page: 1,
                limit,
                totalPages: Math.ceil(filteredAlerts.length / limit),
                totalResults: filteredAlerts.length
            };
        }

        const response = await api.get('/dashboard/alerts', {
            params: filters
        });
        return response.data;
    },

    /**
     * Mark alert as read
     */
    markAlertAsRead: async (alertId: string): Promise<void> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: markAlertAsRead ---', alertId);
            await mockApiDelay();
            return;
        }

        await api.patch(`/dashboard/alerts/${alertId}/read`);
    },

    /**
     * Mark multiple alerts as read
     */
    markAlertsAsRead: async (alertIds: string[]): Promise<void> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: markAlertsAsRead ---', alertIds);
            await mockApiDelay();
            return;
        }

        await api.patch('/dashboard/alerts/mark-read', {
            alertIds
        });
    },

    /**
     * Dismiss alert
     */
    dismissAlert: async (alertId: string): Promise<void> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: dismissAlert ---', alertId);
            await mockApiDelay();
            return;
        }

        await api.delete(`/dashboard/alerts/${alertId}`);
    },

    /**
     * Get quick actions
     */
    getQuickActions: async (): Promise<typeof mockDashboardResponse.quickActions> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getQuickActions ---');
            await mockApiDelay();
            return mockDashboardResponse.quickActions;
        }

        const response = await api.get('/dashboard/quick-actions');
        return response.data;
    },

    /**
     * Refresh dashboard data
     */
    refreshDashboard: async (): Promise<{ lastUpdated: string }> => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: refreshDashboard ---');
            await mockApiDelay();
            return { lastUpdated: new Date().toISOString() };
        }

        const response = await api.post('/dashboard/refresh');
        return response.data;
    },

    /**
     * Get dashboard summary for mobile
     */
    getDashboardSummary: async () => {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            console.log('--- MOCK API: getDashboardSummary ---');
            await mockApiDelay();
            return {
                totalNPAs: mockDashboardResponse.metrics.totalNPAs.count,
                totalAmount: mockDashboardResponse.metrics.totalNPAs.amount,
                npaRatio: mockDashboardResponse.metrics.npaRatio.current,
                urgentAlerts: mockRecentAlerts.filter(
                    alert => alert.severity === 'critical' || alert.severity === 'high'
                ).length
            };
        }

        const response = await api.get('/dashboard/summary');
        return response.data;
    }
};
