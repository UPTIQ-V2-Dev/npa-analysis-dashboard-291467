import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardApi } from '@/services/dashboardApi';
import type { DashboardFilters } from '@/types/dashboard';

export const useDashboard = (filters?: DashboardFilters) => {
    return useQuery({
        queryKey: ['dashboard', filters],
        queryFn: () => dashboardApi.getDashboardData(filters),
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: true,
        refetchOnMount: true
    });
};

export const useDashboardMetrics = (filters?: DashboardFilters) => {
    return useQuery({
        queryKey: ['dashboard-metrics', filters],
        queryFn: () => dashboardApi.getDashboardMetrics(filters),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: true
    });
};

export const useNPATrends = (filters?: {
    dateRange?: { from: string; to: string };
    branchCodes?: string[];
    categories?: string[];
}) => {
    return useQuery({
        queryKey: ['npa-trends', filters],
        queryFn: () => dashboardApi.getNPATrends(filters),
        staleTime: 10 * 60 * 1000 // 10 minutes
    });
};

export const useCategoryBreakdown = (filters?: DashboardFilters) => {
    return useQuery({
        queryKey: ['category-breakdown', filters],
        queryFn: () => dashboardApi.getCategoryBreakdown(filters),
        staleTime: 10 * 60 * 1000
    });
};

export const useLoanTypeBreakdown = (filters?: DashboardFilters) => {
    return useQuery({
        queryKey: ['loan-type-breakdown', filters],
        queryFn: () => dashboardApi.getLoanTypeBreakdown(filters),
        staleTime: 10 * 60 * 1000
    });
};

export const useBranchPerformance = (filters?: {
    limit?: number;
    sortBy?: 'npaRatio' | 'recoveryRate' | 'totalAmount';
    order?: 'asc' | 'desc';
}) => {
    return useQuery({
        queryKey: ['branch-performance', filters],
        queryFn: () => dashboardApi.getBranchPerformance(filters),
        staleTime: 15 * 60 * 1000 // 15 minutes
    });
};

export const useRecentAlerts = (filters?: {
    limit?: number;
    severity?: string[];
    type?: string[];
    unreadOnly?: boolean;
}) => {
    return useQuery({
        queryKey: ['recent-alerts', filters],
        queryFn: () => dashboardApi.getRecentAlerts(filters),
        staleTime: 2 * 60 * 1000, // 2 minutes
        refetchOnWindowFocus: true
    });
};

export const useQuickActions = () => {
    return useQuery({
        queryKey: ['quick-actions'],
        queryFn: () => dashboardApi.getQuickActions(),
        staleTime: 30 * 60 * 1000 // 30 minutes
    });
};

export const useMarkAlertAsRead = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (alertId: string) => dashboardApi.markAlertAsRead(alertId),
        onSuccess: () => {
            // Invalidate and refetch alerts
            queryClient.invalidateQueries({ queryKey: ['recent-alerts'] });
        }
    });
};

export const useMarkAlertsAsRead = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (alertIds: string[]) => dashboardApi.markAlertsAsRead(alertIds),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['recent-alerts'] });
        }
    });
};

export const useDismissAlert = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (alertId: string) => dashboardApi.dismissAlert(alertId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['recent-alerts'] });
        }
    });
};

export const useRefreshDashboard = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => dashboardApi.refreshDashboard(),
        onSuccess: () => {
            // Invalidate all dashboard related queries
            queryClient.invalidateQueries({ queryKey: ['dashboard'] });
            queryClient.invalidateQueries({ queryKey: ['npa-trends'] });
            queryClient.invalidateQueries({ queryKey: ['category-breakdown'] });
            queryClient.invalidateQueries({ queryKey: ['loan-type-breakdown'] });
            queryClient.invalidateQueries({ queryKey: ['branch-performance'] });
            queryClient.invalidateQueries({ queryKey: ['recent-alerts'] });
            queryClient.invalidateQueries({ queryKey: ['quick-actions'] });
        }
    });
};

export const useDashboardSummary = () => {
    return useQuery({
        queryKey: ['dashboard-summary'],
        queryFn: () => dashboardApi.getDashboardSummary(),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: true
    });
};
