import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import {
    TrendingUp,
    TrendingDown,
    Minus,
    DollarSign,
    Percent,
    RotateCcw,
    Shield,
    Calendar,
    Banknote
} from 'lucide-react';
import type { DashboardMetrics } from '@/types/dashboard';
import { formatCurrency, formatPercentage, formatPercentageChange } from '@/utils/formatters';
import { cn } from '@/lib/utils';

interface MetricsCardsProps {
    metrics?: DashboardMetrics;
    loading?: boolean;
    className?: string;
}

export const MetricsCards = ({ metrics, loading, className }: MetricsCardsProps) => {
    if (loading || !metrics) {
        return (
            <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4', className)}>
                {Array.from({ length: 6 }).map((_, i) => (
                    <Card
                        key={i}
                        className='p-6'
                    >
                        <div className='flex items-center justify-between space-y-0 pb-2'>
                            <Skeleton className='h-4 w-24' />
                            <Skeleton className='h-4 w-4 rounded' />
                        </div>
                        <div className='space-y-2'>
                            <Skeleton className='h-8 w-20' />
                            <Skeleton className='h-4 w-16' />
                        </div>
                    </Card>
                ))}
            </div>
        );
    }

    const metricCards = [
        {
            title: 'Total NPAs',
            value: formatCurrency(metrics.totalNPAs.amount, { shortForm: true }),
            subtitle: `${metrics.totalNPAs.count.toLocaleString('en-IN')} accounts`,
            change: metrics.totalNPAs.percentageChange,
            icon: DollarSign,
            color: 'text-blue-600'
        },
        {
            title: 'NPA Ratio',
            value: formatPercentage(metrics.npaRatio.current),
            subtitle: `Previous: ${formatPercentage(metrics.npaRatio.previous)}`,
            change: metrics.npaRatio.percentageChange,
            icon: Percent,
            color: 'text-red-600'
        },
        {
            title: 'Recovery Rate',
            value: formatPercentage(metrics.recoveryRate.current),
            subtitle: `Previous: ${formatPercentage(metrics.recoveryRate.previous)}`,
            change: metrics.recoveryRate.percentageChange,
            icon: RotateCcw,
            color: 'text-green-600'
        },
        {
            title: 'Provisioning',
            value: formatCurrency(metrics.provisioning.amount, { shortForm: true }),
            subtitle: `${formatPercentage(metrics.provisioning.percentage)} of NPAs`,
            change: metrics.provisioning.percentageChange,
            icon: Shield,
            color: 'text-orange-600'
        },
        {
            title: 'Avg Days Past Due',
            value: `${metrics.averageDaysPastDue.current}`,
            subtitle: `Previous: ${metrics.averageDaysPastDue.previous} days`,
            change: metrics.averageDaysPastDue.percentageChange,
            icon: Calendar,
            color: 'text-purple-600'
        },
        {
            title: 'Total Outstanding',
            value: formatCurrency(metrics.totalOutstanding.amount, { shortForm: true }),
            subtitle: 'Gross NPA amount',
            change: metrics.totalOutstanding.percentageChange,
            icon: Banknote,
            color: 'text-indigo-600'
        }
    ];

    return (
        <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4', className)}>
            {metricCards.map(metric => {
                const { text: changeText, trend } = formatPercentageChange(metric.change);
                const IconComponent = metric.icon;
                const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

                // Determine if the trend is positive based on the metric
                // For some metrics like NPA Ratio and Avg Days Past Due, a decrease is good
                const isPositiveTrend = ['NPA Ratio', 'Avg Days Past Due'].includes(metric.title)
                    ? trend === 'down'
                    : trend === 'up';

                return (
                    <Card
                        key={metric.title}
                        className='relative overflow-hidden'
                    >
                        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                            <CardTitle className='text-sm font-medium text-muted-foreground'>{metric.title}</CardTitle>
                            <IconComponent className={cn('h-4 w-4', metric.color)} />
                        </CardHeader>
                        <CardContent>
                            <div className='text-2xl font-bold'>{metric.value}</div>
                            <div className='flex items-center justify-between mt-2'>
                                <p className='text-xs text-muted-foreground'>{metric.subtitle}</p>
                                {trend !== 'neutral' && (
                                    <Badge
                                        variant={isPositiveTrend ? 'default' : 'destructive'}
                                        className='flex items-center gap-1 text-xs'
                                    >
                                        <TrendIcon className='h-3 w-3' />
                                        {changeText}
                                    </Badge>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
};
