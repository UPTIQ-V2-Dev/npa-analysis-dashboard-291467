import { http, HttpResponse } from 'msw';
import {
    mockDashboardResponse,
    mockRecentAlerts,
    mockNPATrendData,
    mockCategoryBreakdown,
    mockLoanTypeBreakdown,
    mockBranchPerformance
} from '@/data/npaData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

export const handlers = [
    // Dashboard endpoints
    http.get(`${API_BASE_URL}/dashboard`, () => {
        return HttpResponse.json(mockDashboardResponse);
    }),

    http.get(`${API_BASE_URL}/dashboard/metrics`, () => {
        return HttpResponse.json(mockDashboardResponse.metrics);
    }),

    http.get(`${API_BASE_URL}/dashboard/trends`, () => {
        return HttpResponse.json(mockNPATrendData);
    }),

    http.get(`${API_BASE_URL}/dashboard/category-breakdown`, () => {
        return HttpResponse.json(mockCategoryBreakdown);
    }),

    http.get(`${API_BASE_URL}/dashboard/loan-type-breakdown`, () => {
        return HttpResponse.json(mockLoanTypeBreakdown);
    }),

    http.get(`${API_BASE_URL}/dashboard/branch-performance`, () => {
        return HttpResponse.json(mockBranchPerformance);
    }),

    http.get(`${API_BASE_URL}/dashboard/alerts`, ({ request }) => {
        const url = new URL(request.url);
        const limit = parseInt(url.searchParams.get('limit') || '10');
        const unreadOnly = url.searchParams.get('unreadOnly') === 'true';
        const severity = url.searchParams.getAll('severity[]');
        const type = url.searchParams.getAll('type[]');

        let filteredAlerts = [...mockRecentAlerts];

        if (unreadOnly) {
            filteredAlerts = filteredAlerts.filter(alert => !alert.isRead);
        }

        if (severity.length) {
            filteredAlerts = filteredAlerts.filter(alert => severity.includes(alert.severity));
        }

        if (type.length) {
            filteredAlerts = filteredAlerts.filter(alert => type.includes(alert.type));
        }

        const paginatedAlerts = filteredAlerts.slice(0, limit);

        return HttpResponse.json({
            results: paginatedAlerts,
            page: 1,
            limit,
            totalPages: Math.ceil(filteredAlerts.length / limit),
            totalResults: filteredAlerts.length
        });
    }),

    http.patch(`${API_BASE_URL}/dashboard/alerts/:id/read`, () => {
        return HttpResponse.json({ success: true });
    }),

    http.patch(`${API_BASE_URL}/dashboard/alerts/mark-read`, () => {
        return HttpResponse.json({ success: true });
    }),

    http.delete(`${API_BASE_URL}/dashboard/alerts/:id`, () => {
        return HttpResponse.json({ success: true });
    }),

    http.get(`${API_BASE_URL}/dashboard/quick-actions`, () => {
        return HttpResponse.json(mockDashboardResponse.quickActions);
    }),

    http.post(`${API_BASE_URL}/dashboard/refresh`, () => {
        return HttpResponse.json({ lastUpdated: new Date().toISOString() });
    }),

    http.get(`${API_BASE_URL}/dashboard/summary`, () => {
        return HttpResponse.json({
            totalNPAs: mockDashboardResponse.metrics.totalNPAs.count,
            totalAmount: mockDashboardResponse.metrics.totalNPAs.amount,
            npaRatio: mockDashboardResponse.metrics.npaRatio.current,
            urgentAlerts: mockRecentAlerts.filter(alert => alert.severity === 'critical' || alert.severity === 'high')
                .length
        });
    })
];
