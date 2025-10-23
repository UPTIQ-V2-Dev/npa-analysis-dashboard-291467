import type { ChartConfig } from '@/types/dashboard';

/**
 * Generate chart colors for consistent theming
 */
export const generateChartColors = (count: number): string[] => {
    const baseColors = [
        '#3b82f6', // Blue
        '#10b981', // Green
        '#f59e0b', // Yellow
        '#ef4444', // Red
        '#8b5cf6', // Purple
        '#06b6d4', // Cyan
        '#84cc16', // Lime
        '#f97316', // Orange
        '#ec4899', // Pink
        '#6b7280' // Gray
    ];

    const colors: string[] = [];
    for (let i = 0; i < count; i++) {
        colors.push(baseColors[i % baseColors.length]);
    }

    return colors;
};

/**
 * Create chart configuration for Recharts
 */
export const createChartConfig = (data: Array<{ label: string; color?: string }> | string[]): ChartConfig => {
    const config: ChartConfig = {};

    data.forEach((item, index) => {
        const label = typeof item === 'string' ? item : item.label;
        const color = typeof item === 'object' && item.color ? item.color : generateChartColors(data.length)[index];

        config[label.toLowerCase().replace(/\s+/g, '_')] = {
            label,
            color
        };
    });

    return config;
};

/**
 * Format chart data for trend lines
 */
export const formatTrendData = (
    data: Array<{ date: string; value: number }>,
    options?: {
        fillGaps?: boolean;
        smoothing?: boolean;
    }
) => {
    const { fillGaps = true, smoothing = false } = options || {};

    let formattedData = data.map(item => ({
        ...item,
        date: new Date(item.date).toLocaleDateString('en-IN', {
            month: 'short',
            year: '2-digit'
        }),
        value: smoothing ? Math.round(item.value * 100) / 100 : item.value
    }));

    // Fill gaps if requested
    if (fillGaps) {
        // Implementation for filling gaps between dates
        // This is a simplified version - you might want more sophisticated gap filling
        formattedData = fillDateGaps(formattedData);
    }

    return formattedData;
};

/**
 * Fill gaps in date series data
 */
const fillDateGaps = (data: Array<{ date: string; value: number }>) => {
    // This is a simplified implementation
    // In a real application, you might want to use a more sophisticated approach
    return data;
};

/**
 * Calculate chart dimensions based on container
 */
export const calculateChartDimensions = (
    containerWidth: number,
    containerHeight: number,
    options?: {
        aspectRatio?: number;
        minHeight?: number;
        maxHeight?: number;
        padding?: { top: number; right: number; bottom: number; left: number };
    }
) => {
    const {
        aspectRatio = 16 / 9,
        minHeight = 200,
        maxHeight = 500,
        padding = { top: 20, right: 30, bottom: 20, left: 40 }
    } = options || {};

    const width = containerWidth - padding.left - padding.right;
    let height = Math.max(minHeight, Math.min(maxHeight, width / aspectRatio));
    height = height - padding.top - padding.bottom;

    return {
        width,
        height,
        padding
    };
};

/**
 * Format tooltip content for charts
 */
export const formatTooltipContent = (
    value: any,
    name: string,
    props: any,
    formatType: 'currency' | 'percentage' | 'number' = 'number'
) => {
    let formattedValue: string;

    switch (formatType) {
        case 'currency':
            formattedValue = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }).format(value);
            break;

        case 'percentage':
            formattedValue = `${Number(value).toFixed(1)}%`;
            break;

        case 'number':
        default:
            formattedValue = new Intl.NumberFormat('en-IN').format(value);
            break;
    }

    return [formattedValue, name];
};

/**
 * Generate gradient definitions for charts
 * Returns gradient configuration objects instead of JSX
 */
export const generateGradientDefs = (colors: string[]) => {
    return colors.map((color, index) => ({
        id: `gradient-${index}`,
        stops: [
            { offset: '5%', stopColor: color, stopOpacity: 0.8 },
            { offset: '95%', stopColor: color, stopOpacity: 0.1 }
        ]
    }));
};

/**
 * Calculate data ranges for chart axes
 */
export const calculateDataRange = (
    data: number[],
    options?: {
        padding?: number;
        forceZero?: boolean;
        roundToNice?: boolean;
    }
) => {
    const { padding = 0.1, forceZero = false, roundToNice = true } = options || {};

    if (data.length === 0) return { min: 0, max: 100 };

    let min = Math.min(...data);
    let max = Math.max(...data);

    if (forceZero) {
        min = Math.min(min, 0);
    }

    const range = max - min;
    const paddingAmount = range * padding;

    min -= paddingAmount;
    max += paddingAmount;

    if (roundToNice) {
        const magnitude = Math.pow(10, Math.floor(Math.log10(range)));
        min = Math.floor(min / magnitude) * magnitude;
        max = Math.ceil(max / magnitude) * magnitude;
    }

    return { min, max };
};

/**
 * Generate tick values for chart axes
 */
export const generateTickValues = (min: number, max: number, tickCount: number = 5): number[] => {
    const ticks: number[] = [];
    const step = (max - min) / (tickCount - 1);

    for (let i = 0; i < tickCount; i++) {
        ticks.push(min + step * i);
    }

    return ticks;
};

/**
 * Prepare data for pie/donut charts
 */
export const preparePieChartData = (
    data: Array<{ name: string; value: number; color?: string }>,
    options?: {
        sortByValue?: boolean;
        includeOthers?: boolean;
        othersThreshold?: number;
    }
) => {
    const { sortByValue = true, includeOthers = true, othersThreshold = 0.05 } = options || {};

    let processedData = [...data];

    if (sortByValue) {
        processedData.sort((a, b) => b.value - a.value);
    }

    if (includeOthers) {
        const total = processedData.reduce((sum, item) => sum + item.value, 0);
        const threshold = total * othersThreshold;

        const mainItems = processedData.filter(item => item.value >= threshold);
        const otherItems = processedData.filter(item => item.value < threshold);

        if (otherItems.length > 0) {
            const othersSum = otherItems.reduce((sum, item) => sum + item.value, 0);
            mainItems.push({
                name: 'Others',
                value: othersSum,
                color: '#6b7280'
            });
        }

        processedData = mainItems;
    }

    // Assign colors if not provided
    const colors = generateChartColors(processedData.length);
    processedData = processedData.map((item, index) => ({
        ...item,
        color: item.color || colors[index]
    }));

    return processedData;
};

/**
 * Create responsive chart props
 */
export const createResponsiveChartProps = (width?: number, height?: number) => ({
    width: width || '100%',
    height: height || 300,
    margin: { top: 20, right: 30, left: 40, bottom: 20 }
});
