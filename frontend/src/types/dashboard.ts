import type { NPACategory, NPAStatus, LoanType } from './npa';

export interface DashboardMetrics {
    totalNPAs: {
        count: number;
        amount: number;
        percentageChange: number;
    };
    npaRatio: {
        current: number;
        previous: number;
        percentageChange: number;
    };
    recoveryRate: {
        current: number;
        previous: number;
        percentageChange: number;
    };
    provisioning: {
        amount: number;
        percentage: number;
        percentageChange: number;
    };
    averageDaysPastDue: {
        current: number;
        previous: number;
        percentageChange: number;
    };
    totalOutstanding: {
        amount: number;
        percentageChange: number;
    };
}

export interface TrendDataPoint {
    date: string;
    value: number;
    category?: string;
}

export interface NPATrendData {
    overall: TrendDataPoint[];
    byCategory: {
        substandard: TrendDataPoint[];
        doubtful: TrendDataPoint[];
        loss: TrendDataPoint[];
    };
    recovery: TrendDataPoint[];
}

export interface CategoryBreakdown {
    category: NPACategory;
    count: number;
    amount: number;
    percentage: number;
    color: string;
}

export interface LoanTypeBreakdown {
    loanType: LoanType;
    count: number;
    amount: number;
    percentage: number;
    color: string;
}

export interface StatusBreakdown {
    status: NPAStatus;
    count: number;
    amount: number;
    percentage: number;
    color: string;
}

export interface BranchPerformance {
    branchCode: string;
    branchName: string;
    totalNPAs: number;
    totalAmount: number;
    npaRatio: number;
    recoveryRate: number;
    ranking: number;
}

export interface RecentAlert {
    id: string;
    type: 'overdue_action' | 'high_value_account' | 'escalation_required' | 'recovery_opportunity';
    severity: 'low' | 'medium' | 'high' | 'critical';
    title: string;
    message: string;
    accountId?: string;
    accountNumber?: string;
    amount?: number;
    dueDate?: string;
    createdAt: string;
    isRead: boolean;
}

export interface QuickAction {
    id: string;
    title: string;
    description: string;
    icon: string;
    href: string;
    count?: number;
    badge?: {
        text: string;
        variant: 'default' | 'secondary' | 'destructive' | 'outline';
    };
}

export interface DashboardResponse {
    metrics: DashboardMetrics;
    trends: NPATrendData;
    categoryBreakdown: CategoryBreakdown[];
    loanTypeBreakdown: LoanTypeBreakdown[];
    statusBreakdown: StatusBreakdown[];
    branchPerformance: BranchPerformance[];
    recentAlerts: RecentAlert[];
    quickActions: QuickAction[];
    lastUpdated: string;
}

export interface DashboardFilters {
    dateRange?: {
        from: string;
        to: string;
    };
    branchCodes?: string[];
    categories?: NPACategory[];
    loanTypes?: LoanType[];
    comparisonPeriod?: 'month' | 'quarter' | 'year';
}

export interface ChartConfig {
    [key: string]: {
        label: string;
        color: string;
    };
}

export interface MetricCardProps {
    title: string;
    value: string | number;
    change?: number;
    trend?: 'up' | 'down' | 'neutral';
    icon?: string;
    subtitle?: string;
    loading?: boolean;
}
