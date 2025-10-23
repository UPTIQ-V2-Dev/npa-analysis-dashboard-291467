import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from 'recharts';
import { PieChart as PieChartIcon, AlertTriangle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { CategoryBreakdown as CategoryBreakdownType, LoanTypeBreakdown } from '@/types/dashboard';
import { formatCurrency, formatPercentage } from '@/utils/formatters';
import { createResponsiveChartProps } from '@/utils/chartHelpers';

interface CategoryBreakdownProps {
    categoryData?: CategoryBreakdownType[];
    loanTypeData?: LoanTypeBreakdown[];
    loading?: boolean;
    className?: string;
}

export const CategoryBreakdown = ({ categoryData, loanTypeData, loading, className }: CategoryBreakdownProps) => {
    if (loading || (!categoryData && !loanTypeData)) {
        return (
            <Card className={className}>
                <CardHeader>
                    <div className='flex items-center justify-between'>
                        <div>
                            <Skeleton className='h-6 w-32 mb-2' />
                            <Skeleton className='h-4 w-48' />
                        </div>
                        <Skeleton className='h-4 w-4 rounded' />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className='flex gap-4'>
                        <Skeleton className='h-64 w-64 rounded-full' />
                        <div className='flex-1 space-y-4'>
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div
                                    key={i}
                                    className='flex items-center justify-between'
                                >
                                    <div className='flex items-center gap-2'>
                                        <Skeleton className='h-4 w-4 rounded' />
                                        <Skeleton className='h-4 w-20' />
                                    </div>
                                    <Skeleton className='h-4 w-16' />
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    const chartProps = createResponsiveChartProps(undefined, 320);

    const customTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className='bg-background border rounded-lg shadow-lg p-3'>
                    <p className='font-medium mb-2 capitalize'>{data.category || data.loanType?.replace('_', ' ')}</p>
                    <p className='text-sm'>Count: {data.count.toLocaleString('en-IN')}</p>
                    <p className='text-sm'>Amount: {formatCurrency(data.amount, { shortForm: true })}</p>
                    <p className='text-sm'>Share: {formatPercentage(data.percentage)}</p>
                </div>
            );
        }
        return null;
    };

    const renderCustomLabel = (entry: any) => {
        return `${formatPercentage(entry.percentage)}`;
    };

    return (
        <Card className={className}>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <div>
                        <CardTitle className='flex items-center gap-2'>
                            <PieChartIcon className='h-5 w-5 text-blue-600' />
                            Portfolio Breakdown
                        </CardTitle>
                        <p className='text-sm text-muted-foreground mt-1'>Distribution by category and loan type</p>
                    </div>
                    <AlertTriangle className='h-5 w-5 text-muted-foreground' />
                </div>
            </CardHeader>
            <CardContent>
                <Tabs
                    defaultValue='category'
                    className='w-full'
                >
                    <TabsList className='grid w-full grid-cols-2 mb-4'>
                        <TabsTrigger value='category'>By Category</TabsTrigger>
                        <TabsTrigger value='loantype'>By Loan Type</TabsTrigger>
                    </TabsList>

                    {categoryData && (
                        <TabsContent
                            value='category'
                            className='mt-4'
                        >
                            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                                {/* Pie Chart */}
                                <div className='flex justify-center'>
                                    <ResponsiveContainer
                                        width={300}
                                        height={300}
                                    >
                                        <PieChart>
                                            <Pie
                                                data={categoryData as any}
                                                cx='50%'
                                                cy='50%'
                                                labelLine={false}
                                                label={renderCustomLabel}
                                                outerRadius={100}
                                                fill='#8884d8'
                                                dataKey='amount'
                                            >
                                                {categoryData.map((entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={entry.color}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip content={customTooltip} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>

                                {/* Legend and Stats */}
                                <div className='space-y-4'>
                                    <h4 className='font-semibold'>Category Details</h4>
                                    {categoryData.map((item, index) => (
                                        <div
                                            key={index}
                                            className='flex items-center justify-between p-3 rounded-lg bg-muted/30'
                                        >
                                            <div className='flex items-center gap-3'>
                                                <div
                                                    className='w-4 h-4 rounded-full'
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                <div>
                                                    <p className='font-medium capitalize'>{item.category}</p>
                                                    <p className='text-sm text-muted-foreground'>
                                                        {item.count.toLocaleString('en-IN')} accounts
                                                    </p>
                                                </div>
                                            </div>
                                            <div className='text-right'>
                                                <p className='font-semibold'>
                                                    {formatCurrency(item.amount, { shortForm: true })}
                                                </p>
                                                <Badge variant='secondary'>{formatPercentage(item.percentage)}</Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>
                    )}

                    {loanTypeData && (
                        <TabsContent
                            value='loantype'
                            className='mt-4'
                        >
                            <div className='space-y-6'>
                                {/* Bar Chart */}
                                <ResponsiveContainer {...chartProps}>
                                    <BarChart
                                        data={loanTypeData as any}
                                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid
                                            strokeDasharray='3 3'
                                            className='stroke-muted'
                                        />
                                        <XAxis
                                            dataKey='loanType'
                                            className='text-xs'
                                            axisLine={false}
                                            tickLine={false}
                                            tickFormatter={value =>
                                                value
                                                    .replace('_', ' ')
                                                    .split(' ')
                                                    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
                                                    .join(' ')
                                            }
                                            angle={-45}
                                            textAnchor='end'
                                            height={80}
                                        />
                                        <YAxis
                                            className='text-xs'
                                            axisLine={false}
                                            tickLine={false}
                                            tickFormatter={value =>
                                                formatCurrency(value, { shortForm: true, showSymbol: false })
                                            }
                                        />
                                        <Tooltip content={customTooltip} />
                                        <Bar
                                            dataKey='amount'
                                            radius={[4, 4, 0, 0]}
                                        >
                                            {loanTypeData.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={entry.color}
                                                />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>

                                {/* Loan Type Stats */}
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                    {loanTypeData.map((item, index) => (
                                        <div
                                            key={index}
                                            className='flex items-center justify-between p-3 rounded-lg bg-muted/30'
                                        >
                                            <div className='flex items-center gap-3'>
                                                <div
                                                    className='w-4 h-4 rounded-full'
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                <div>
                                                    <p className='font-medium'>
                                                        {item.loanType
                                                            .replace('_', ' ')
                                                            .split(' ')
                                                            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                                            .join(' ')}
                                                    </p>
                                                    <p className='text-sm text-muted-foreground'>
                                                        {item.count.toLocaleString('en-IN')} accounts
                                                    </p>
                                                </div>
                                            </div>
                                            <div className='text-right'>
                                                <p className='font-semibold'>
                                                    {formatCurrency(item.amount, { shortForm: true })}
                                                </p>
                                                <Badge variant='secondary'>{formatPercentage(item.percentage)}</Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>
                    )}
                </Tabs>
            </CardContent>
        </Card>
    );
};
