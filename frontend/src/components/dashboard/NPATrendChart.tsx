import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    Area,
    AreaChart
} from 'recharts';
import { TrendingUp, BarChart3 } from 'lucide-react';
import type { NPATrendData } from '@/types/dashboard';
import { formatDate } from '@/utils/formatters';
import { formatTrendData, createResponsiveChartProps } from '@/utils/chartHelpers';

interface NPATrendChartProps {
    data?: NPATrendData;
    loading?: boolean;
    className?: string;
}

export const NPATrendChart = ({ data, loading, className }: NPATrendChartProps) => {
    if (loading || !data) {
        return (
            <Card className={className}>
                <CardHeader>
                    <div className='flex items-center justify-between'>
                        <div>
                            <Skeleton className='h-6 w-40 mb-2' />
                            <Skeleton className='h-4 w-64' />
                        </div>
                        <Skeleton className='h-4 w-4 rounded' />
                    </div>
                </CardHeader>
                <CardContent>
                    <Skeleton className='h-80 w-full' />
                </CardContent>
            </Card>
        );
    }

    // Format data for charts
    const overallTrendData = formatTrendData(data.overall);
    const categoryTrendData = data.byCategory.substandard.map((item, index) => ({
        date: formatDate(item.date, 'short'),
        substandard: item.value,
        doubtful: data.byCategory.doubtful[index]?.value || 0,
        loss: data.byCategory.loss[index]?.value || 0
    }));

    const recoveryTrendData = formatTrendData(data.recovery);

    const chartProps = createResponsiveChartProps(undefined, 320);

    const customTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className='bg-background border rounded-lg shadow-lg p-3'>
                    <p className='font-medium mb-2'>{label}</p>
                    {payload.map((entry: any, index: number) => (
                        <p
                            key={index}
                            className='text-sm'
                            style={{ color: entry.color }}
                        >
                            {entry.name}:{' '}
                            {typeof entry.value === 'number' && entry.name !== 'Recovery Rate'
                                ? entry.value.toLocaleString('en-IN')
                                : `${entry.value}%`}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <Card className={className}>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <div>
                        <CardTitle className='flex items-center gap-2'>
                            <TrendingUp className='h-5 w-5 text-blue-600' />
                            NPA Trends
                        </CardTitle>
                        <p className='text-sm text-muted-foreground mt-1'>
                            Historical trends and category breakdown over time
                        </p>
                    </div>
                    <BarChart3 className='h-5 w-5 text-muted-foreground' />
                </div>
            </CardHeader>
            <CardContent>
                <Tabs
                    defaultValue='overall'
                    className='w-full'
                >
                    <TabsList className='grid w-full grid-cols-3 mb-4'>
                        <TabsTrigger value='overall'>Overall Trend</TabsTrigger>
                        <TabsTrigger value='category'>By Category</TabsTrigger>
                        <TabsTrigger value='recovery'>Recovery Rate</TabsTrigger>
                    </TabsList>

                    <TabsContent
                        value='overall'
                        className='mt-4'
                    >
                        <ResponsiveContainer {...chartProps}>
                            <AreaChart data={overallTrendData}>
                                <defs>
                                    <linearGradient
                                        id='overallGradient'
                                        x1='0'
                                        y1='0'
                                        x2='0'
                                        y2='1'
                                    >
                                        <stop
                                            offset='5%'
                                            stopColor='#3b82f6'
                                            stopOpacity={0.3}
                                        />
                                        <stop
                                            offset='95%'
                                            stopColor='#3b82f6'
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray='3 3'
                                    className='stroke-muted'
                                />
                                <XAxis
                                    dataKey='date'
                                    className='text-xs'
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    className='text-xs'
                                    axisLine={false}
                                    tickLine={false}
                                    tickFormatter={value => value.toLocaleString('en-IN')}
                                />
                                <Tooltip content={customTooltip} />
                                <Area
                                    type='monotone'
                                    dataKey='value'
                                    stroke='#3b82f6'
                                    fillOpacity={1}
                                    fill='url(#overallGradient)'
                                    strokeWidth={2}
                                    name='Total NPAs'
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </TabsContent>

                    <TabsContent
                        value='category'
                        className='mt-4'
                    >
                        <ResponsiveContainer {...chartProps}>
                            <LineChart data={categoryTrendData}>
                                <CartesianGrid
                                    strokeDasharray='3 3'
                                    className='stroke-muted'
                                />
                                <XAxis
                                    dataKey='date'
                                    className='text-xs'
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    className='text-xs'
                                    axisLine={false}
                                    tickLine={false}
                                    tickFormatter={value => value.toLocaleString('en-IN')}
                                />
                                <Tooltip content={customTooltip} />
                                <Legend />
                                <Line
                                    type='monotone'
                                    dataKey='substandard'
                                    stroke='#f59e0b'
                                    strokeWidth={2}
                                    dot={{ r: 4 }}
                                    name='Substandard'
                                />
                                <Line
                                    type='monotone'
                                    dataKey='doubtful'
                                    stroke='#ef4444'
                                    strokeWidth={2}
                                    dot={{ r: 4 }}
                                    name='Doubtful'
                                />
                                <Line
                                    type='monotone'
                                    dataKey='loss'
                                    stroke='#dc2626'
                                    strokeWidth={2}
                                    dot={{ r: 4 }}
                                    name='Loss'
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </TabsContent>

                    <TabsContent
                        value='recovery'
                        className='mt-4'
                    >
                        <ResponsiveContainer {...chartProps}>
                            <AreaChart data={recoveryTrendData}>
                                <defs>
                                    <linearGradient
                                        id='recoveryGradient'
                                        x1='0'
                                        y1='0'
                                        x2='0'
                                        y2='1'
                                    >
                                        <stop
                                            offset='5%'
                                            stopColor='#10b981'
                                            stopOpacity={0.3}
                                        />
                                        <stop
                                            offset='95%'
                                            stopColor='#10b981'
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    strokeDasharray='3 3'
                                    className='stroke-muted'
                                />
                                <XAxis
                                    dataKey='date'
                                    className='text-xs'
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    className='text-xs'
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[0, 100]}
                                    tickFormatter={value => `${value}%`}
                                />
                                <Tooltip content={customTooltip} />
                                <Area
                                    type='monotone'
                                    dataKey='value'
                                    stroke='#10b981'
                                    fillOpacity={1}
                                    fill='url(#recoveryGradient)'
                                    strokeWidth={2}
                                    name='Recovery Rate'
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
};
