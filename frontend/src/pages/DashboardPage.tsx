import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Download, Filter, TrendingUp } from 'lucide-react';
import { MetricsCards } from '@/components/dashboard/MetricsCards';
import { NPATrendChart } from '@/components/dashboard/NPATrendChart';
import { CategoryBreakdown } from '@/components/dashboard/CategoryBreakdown';
import { RecentAlerts } from '@/components/dashboard/RecentAlerts';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { useDashboard, useMarkAlertAsRead, useDismissAlert, useRefreshDashboard } from '@/hooks/useDashboard';
import { formatDate } from '@/utils/formatters';
import { cn } from '@/lib/utils';
import type { DashboardFilters } from '@/types/dashboard';

export const DashboardPage = () => {
    const [filters] = useState<DashboardFilters>({});
    // TODO: Implement setFilters for future filter functionality

    const { data: dashboardData, isLoading, error, refetch } = useDashboard(filters);

    const markAlertAsRead = useMarkAlertAsRead();
    const dismissAlert = useDismissAlert();
    const refreshDashboard = useRefreshDashboard();

    const handleRefresh = () => {
        refreshDashboard.mutate();
    };

    const handleMarkAlertAsRead = (alertId: string) => {
        markAlertAsRead.mutate(alertId);
    };

    const handleDismissAlert = (alertId: string) => {
        dismissAlert.mutate(alertId);
    };

    const isRefreshing = refreshDashboard.isPending;

    if (error) {
        return (
            <div className='container mx-auto p-6 max-w-7xl'>
                <Card className='p-8 text-center'>
                    <CardContent>
                        <div className='flex flex-col items-center gap-4'>
                            <TrendingUp className='h-12 w-12 text-muted-foreground' />
                            <div>
                                <h3 className='text-lg font-semibold'>Failed to load dashboard</h3>
                                <p className='text-muted-foreground mt-1'>
                                    Unable to fetch dashboard data. Please try again.
                                </p>
                            </div>
                            <Button onClick={() => refetch()}>
                                <RefreshCw className='h-4 w-4 mr-2' />
                                Retry
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className='container mx-auto p-6 max-w-7xl space-y-6'>
            {/* Header */}
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
                <div>
                    <h1 className='text-3xl font-bold tracking-tight'>NPA Dashboard</h1>
                    <p className='text-muted-foreground mt-1'>
                        Comprehensive view of non-performing assets and recovery metrics
                    </p>
                    {dashboardData?.lastUpdated && (
                        <p className='text-sm text-muted-foreground mt-1'>
                            Last updated: {formatDate(dashboardData.lastUpdated, 'medium')} at{' '}
                            {new Date(dashboardData.lastUpdated).toLocaleTimeString('en-IN', {
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>
                    )}
                </div>

                <div className='flex items-center gap-2'>
                    <Button
                        variant='outline'
                        size='sm'
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                        className='gap-2'
                    >
                        <RefreshCw className={cn('h-4 w-4', isRefreshing && 'animate-spin')} />
                        Refresh
                    </Button>

                    <Button
                        variant='outline'
                        size='sm'
                        className='gap-2'
                    >
                        <Filter className='h-4 w-4' />
                        Filters
                    </Button>

                    <Button
                        variant='outline'
                        size='sm'
                        className='gap-2'
                    >
                        <Download className='h-4 w-4' />
                        Export
                    </Button>
                </div>
            </div>

            {/* Key Metrics */}
            <MetricsCards
                metrics={dashboardData?.metrics}
                loading={isLoading}
                className='mb-6'
            />

            {/* Main Content Grid */}
            <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
                {/* Left Column - Charts */}
                <div className='xl:col-span-2 space-y-6'>
                    {/* NPA Trends */}
                    <NPATrendChart
                        data={dashboardData?.trends}
                        loading={isLoading}
                    />

                    {/* Category and Loan Type Breakdown */}
                    <CategoryBreakdown
                        categoryData={dashboardData?.categoryBreakdown}
                        loanTypeData={dashboardData?.loanTypeBreakdown}
                        loading={isLoading}
                    />
                </div>

                {/* Right Column - Alerts and Actions */}
                <div className='space-y-6'>
                    {/* Recent Alerts */}
                    <RecentAlerts
                        alerts={dashboardData?.recentAlerts}
                        loading={isLoading}
                        onMarkAsRead={handleMarkAlertAsRead}
                        onDismiss={handleDismissAlert}
                    />

                    {/* Quick Actions */}
                    <QuickActions
                        actions={dashboardData?.quickActions}
                        loading={isLoading}
                    />
                </div>
            </div>

            {/* Branch Performance */}
            {dashboardData?.branchPerformance && (
                <Card>
                    <CardHeader>
                        <CardTitle className='flex items-center gap-2'>
                            <TrendingUp className='h-5 w-5 text-blue-600' />
                            Top Performing Branches
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                            {dashboardData.branchPerformance.slice(0, 6).map((branch, index) => (
                                <Card
                                    key={branch.branchCode}
                                    className='p-4'
                                >
                                    <div className='flex items-center justify-between mb-2'>
                                        <h4 className='font-medium text-sm'>{branch.branchName}</h4>
                                        <span className='text-xs text-muted-foreground'>#{branch.ranking}</span>
                                    </div>
                                    <div className='space-y-1 text-sm'>
                                        <div className='flex justify-between'>
                                            <span className='text-muted-foreground'>NPAs:</span>
                                            <span>{branch.totalNPAs.toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className='flex justify-between'>
                                            <span className='text-muted-foreground'>NPA Ratio:</span>
                                            <span>{branch.npaRatio.toFixed(1)}%</span>
                                        </div>
                                        <div className='flex justify-between'>
                                            <span className='text-muted-foreground'>Recovery:</span>
                                            <span className='text-green-600'>{branch.recoveryRate.toFixed(1)}%</span>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};
