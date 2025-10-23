import type { DashboardMetrics, RecentAlert, QuickAction } from '@/types/dashboard';

export const mockMetricsFixture: DashboardMetrics = {
    totalNPAs: {
        count: 1247,
        amount: 18540000000,
        percentageChange: -2.5
    },
    npaRatio: {
        current: 8.2,
        previous: 8.7,
        percentageChange: -5.7
    },
    recoveryRate: {
        current: 42.3,
        previous: 38.9,
        percentageChange: 8.7
    },
    provisioning: {
        amount: 5562000000,
        percentage: 30.0,
        percentageChange: 1.2
    },
    averageDaysPastDue: {
        current: 285,
        previous: 292,
        percentageChange: -2.4
    },
    totalOutstanding: {
        amount: 22625000000,
        percentageChange: -1.8
    }
};

export const mockAlertsFixture: RecentAlert[] = [
    {
        id: '1',
        type: 'overdue_action',
        severity: 'high',
        title: 'Overdue Recovery Action',
        message: 'Legal notice for account NPA001 is overdue by 5 days',
        accountId: '1',
        accountNumber: 'NPA001',
        dueDate: '2024-11-15',
        createdAt: '2024-10-20T09:00:00Z',
        isRead: false
    },
    {
        id: '2',
        type: 'high_value_account',
        severity: 'critical',
        title: 'High Value Account Alert',
        message: 'Account NPA002 with outstanding ₹42 Lakhs requires immediate attention',
        accountId: '2',
        accountNumber: 'NPA002',
        amount: 4200000,
        createdAt: '2024-10-19T14:30:00Z',
        isRead: false
    }
];

export const mockQuickActionsFixture: QuickAction[] = [
    {
        id: '1',
        title: 'Pending Actions',
        description: 'Recovery actions requiring immediate attention',
        icon: 'Clock',
        href: '/recovery',
        count: 23,
        badge: {
            text: 'Urgent',
            variant: 'destructive'
        }
    },
    {
        id: '2',
        title: 'High Value NPAs',
        description: 'Accounts with outstanding > ₹50 Lakhs',
        icon: 'AlertTriangle',
        href: '/portfolio?filter=high-value',
        count: 87
    }
];
