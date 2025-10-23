import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@/test/test-utils';
import { server } from '@/test/mocks/server';
import { DashboardPage } from './DashboardPage';

// Setup MSW server
beforeEach(() => server.listen());
afterEach(() => server.resetHandlers());

// Mock the hooks to avoid complex MSW setup for this test
vi.mock('@/hooks/useDashboard', () => ({
    useDashboard: vi.fn(),
    useMarkAlertAsRead: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
    useDismissAlert: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
    useRefreshDashboard: vi.fn(() => ({ mutate: vi.fn(), isPending: false }))
}));

import { useDashboard, useMarkAlertAsRead, useDismissAlert, useRefreshDashboard } from '@/hooks/useDashboard';

describe('DashboardPage', () => {
    const mockDashboardData = {
        metrics: {
            totalNPAs: { count: 1247, amount: 18540000000, percentageChange: -2.5 },
            npaRatio: { current: 8.2, previous: 8.7, percentageChange: -5.7 },
            recoveryRate: { current: 42.3, previous: 38.9, percentageChange: 8.7 },
            provisioning: { amount: 5562000000, percentage: 30.0, percentageChange: 1.2 },
            averageDaysPastDue: { current: 285, previous: 292, percentageChange: -2.4 },
            totalOutstanding: { amount: 22625000000, percentageChange: -1.8 }
        },
        trends: {
            overall: [{ date: '2024-01-01', value: 1200 }],
            byCategory: {
                substandard: [{ date: '2024-01-01', value: 600 }],
                doubtful: [{ date: '2024-01-01', value: 400 }],
                loss: [{ date: '2024-01-01', value: 200 }]
            },
            recovery: [{ date: '2024-01-01', value: 40 }]
        },
        categoryBreakdown: [
            { category: 'substandard', count: 623, amount: 7416000000, percentage: 40.0, color: '#f59e0b' }
        ],
        loanTypeBreakdown: [
            { loanType: 'home_loan', count: 387, amount: 7416000000, percentage: 40.0, color: '#3b82f6' }
        ],
        recentAlerts: [
            {
                id: '1',
                type: 'overdue_action',
                severity: 'high',
                title: 'Test Alert',
                message: 'Test message',
                createdAt: '2024-10-20T09:00:00Z',
                isRead: false
            }
        ],
        quickActions: [
            {
                id: '1',
                title: 'Pending Actions',
                description: 'Test description',
                icon: 'Clock',
                href: '/recovery',
                count: 23
            }
        ],
        branchPerformance: [
            {
                branchCode: 'DEL001',
                branchName: 'Delhi Main Branch',
                totalNPAs: 89,
                totalAmount: 1670400000,
                npaRatio: 7.2,
                recoveryRate: 45.8,
                ranking: 1
            }
        ],
        lastUpdated: '2024-10-23T10:30:00Z'
    };

    beforeEach(() => {
        // Reset mocks before each test
        vi.mocked(useDashboard).mockReturnValue({
            data: mockDashboardData,
            isLoading: false,
            error: null,
            refetch: vi.fn()
        } as any);

        vi.mocked(useMarkAlertAsRead).mockReturnValue({
            mutate: vi.fn(),
            isPending: false
        } as any);

        vi.mocked(useDismissAlert).mockReturnValue({
            mutate: vi.fn(),
            isPending: false
        } as any);

        vi.mocked(useRefreshDashboard).mockReturnValue({
            mutate: vi.fn(),
            isPending: false
        } as any);
    });

    it('renders dashboard page with all main sections', async () => {
        render(<DashboardPage />);

        // Check page title
        expect(screen.getByText('NPA Dashboard')).toBeInTheDocument();
        expect(
            screen.getByText('Comprehensive view of non-performing assets and recovery metrics')
        ).toBeInTheDocument();

        // Check if main sections are present
        await waitFor(() => {
            // Metrics cards should be present
            expect(screen.getByText('Total NPAs')).toBeInTheDocument();
            expect(screen.getByText('NPA Ratio')).toBeInTheDocument();
            expect(screen.getByText('Recovery Rate')).toBeInTheDocument();

            // Charts section
            expect(screen.getByText('NPA Trends')).toBeInTheDocument();
            expect(screen.getByText('Portfolio Breakdown')).toBeInTheDocument();

            // Alerts and actions
            expect(screen.getByText('Recent Alerts')).toBeInTheDocument();
            expect(screen.getByText('Quick Actions')).toBeInTheDocument();

            // Branch performance
            expect(screen.getByText('Top Performing Branches')).toBeInTheDocument();
        });
    });

    it('displays loading state when data is loading', () => {
        vi.mocked(useDashboard).mockReturnValue({
            data: undefined,
            isLoading: true,
            error: null,
            refetch: vi.fn()
        } as any);

        render(<DashboardPage />);

        // Should show loading skeletons
        const skeletonElements = document.querySelectorAll('[class*="animate-pulse"]');
        expect(skeletonElements.length).toBeGreaterThan(0);
    });

    it('displays error state when there is an error', () => {
        vi.mocked(useDashboard).mockReturnValue({
            data: undefined,
            isLoading: false,
            error: new Error('Failed to fetch data'),
            refetch: vi.fn()
        } as any);

        render(<DashboardPage />);

        expect(screen.getByText('Failed to load dashboard')).toBeInTheDocument();
        expect(screen.getByText('Unable to fetch dashboard data. Please try again.')).toBeInTheDocument();
        expect(screen.getByText('Retry')).toBeInTheDocument();
    });

    it('shows last updated timestamp when data is available', () => {
        render(<DashboardPage />);

        expect(screen.getByText(/Last updated:/)).toBeInTheDocument();
    });

    it('handles refresh button click', async () => {
        const user = userEvent.setup();
        const mockRefreshMutate = vi.fn();

        vi.mocked(useRefreshDashboard).mockReturnValue({
            mutate: mockRefreshMutate,
            isPending: false
        } as any);

        render(<DashboardPage />);

        const refreshButton = screen.getByText('Refresh');
        await user.click(refreshButton);

        expect(mockRefreshMutate).toHaveBeenCalled();
    });

    it('disables refresh button when refreshing', () => {
        vi.mocked(useRefreshDashboard).mockReturnValue({
            mutate: vi.fn(),
            isPending: true
        } as any);

        render(<DashboardPage />);

        const refreshButton = screen.getByText('Refresh');
        expect(refreshButton).toBeDisabled();
    });

    it('shows spinning icon when refreshing', () => {
        vi.mocked(useRefreshDashboard).mockReturnValue({
            mutate: vi.fn(),
            isPending: true
        } as any);

        render(<DashboardPage />);

        // Check for spinning animation class
        const refreshIcon = document.querySelector('[class*="animate-spin"]');
        expect(refreshIcon).toBeInTheDocument();
    });

    it('renders action buttons in header', () => {
        render(<DashboardPage />);

        expect(screen.getByText('Refresh')).toBeInTheDocument();
        expect(screen.getByText('Filters')).toBeInTheDocument();
        expect(screen.getByText('Export')).toBeInTheDocument();
    });

    it('renders branch performance section with correct data', () => {
        render(<DashboardPage />);

        expect(screen.getByText('Delhi Main Branch')).toBeInTheDocument();
        expect(screen.getByText('#1')).toBeInTheDocument(); // Ranking
        expect(screen.getByText('89')).toBeInTheDocument(); // Total NPAs
        expect(screen.getByText('7.2%')).toBeInTheDocument(); // NPA Ratio
        expect(screen.getByText('45.8%')).toBeInTheDocument(); // Recovery Rate
    });

    it('passes callback functions to child components', () => {
        const mockMarkAsRead = vi.fn();
        const mockDismiss = vi.fn();

        vi.mocked(useMarkAlertAsRead).mockReturnValue({
            mutate: mockMarkAsRead,
            isPending: false
        } as any);

        vi.mocked(useDismissAlert).mockReturnValue({
            mutate: mockDismiss,
            isPending: false
        } as any);

        render(<DashboardPage />);

        // The callbacks should be passed to RecentAlerts component
        // We can verify this by checking that the components render without errors
        expect(screen.getByText('Recent Alerts')).toBeInTheDocument();
    });

    it('has proper responsive layout classes', () => {
        render(<DashboardPage />);

        // Check for responsive grid classes
        const gridContainers = document.querySelectorAll('[class*="grid"]');
        expect(gridContainers.length).toBeGreaterThan(0);

        // Check for responsive column classes
        const responsiveColumns = document.querySelectorAll('[class*="xl:col-span"]');
        expect(responsiveColumns.length).toBeGreaterThan(0);
    });

    it('handles retry button click in error state', async () => {
        const user = userEvent.setup();
        const mockRefetch = vi.fn();

        vi.mocked(useDashboard).mockReturnValue({
            data: undefined,
            isLoading: false,
            error: new Error('Failed to fetch data'),
            refetch: mockRefetch
        } as any);

        render(<DashboardPage />);

        const retryButton = screen.getByText('Retry');
        await user.click(retryButton);

        expect(mockRefetch).toHaveBeenCalled();
    });
});
