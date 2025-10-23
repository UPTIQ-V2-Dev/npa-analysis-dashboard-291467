import type { NPAAccount, RecoveryAction, PaymentHistory, NPAPortfolioResponse } from '@/types/npa';
import type {
    DashboardResponse,
    DashboardMetrics,
    NPATrendData,
    CategoryBreakdown,
    LoanTypeBreakdown,
    StatusBreakdown,
    BranchPerformance,
    RecentAlert,
    QuickAction,
    TrendDataPoint
} from '@/types/dashboard';

// Mock NPA Accounts
export const mockNPAAccounts: NPAAccount[] = [
    {
        id: '1',
        accountNumber: 'NPA001',
        borrowerName: 'Rajesh Kumar',
        borrowerId: 'PAN123456789',
        contactNumber: '+91-9876543210',
        email: 'rajesh.kumar@email.com',
        loanType: 'home_loan',
        originalLoanAmount: 2500000,
        outstandingAmount: 1850000,
        overdueAmount: 125000,
        daysPastDue: 180,
        npaCategory: 'substandard',
        status: 'recovery_initiated',
        branchCode: 'DEL001',
        branchName: 'Delhi Main Branch',
        relationshipManager: 'Priya Sharma',
        npaDate: '2024-05-15',
        lastPaymentDate: '2024-04-10',
        nextActionDate: '2024-11-15',
        recoveryStage: 'notice',
        securityValue: 2800000,
        provisioning: 185000,
        createdAt: '2023-01-15T10:30:00Z',
        updatedAt: '2024-10-20T14:22:00Z'
    },
    {
        id: '2',
        accountNumber: 'NPA002',
        borrowerName: 'Sunita Enterprises',
        borrowerId: 'CIN987654321',
        contactNumber: '+91-8765432109',
        email: 'contact@sunitaenterprises.com',
        loanType: 'business_loan',
        originalLoanAmount: 5000000,
        outstandingAmount: 4200000,
        overdueAmount: 350000,
        daysPastDue: 270,
        npaCategory: 'doubtful',
        status: 'legal_action',
        branchCode: 'MUM002',
        branchName: 'Mumbai Corporate Branch',
        relationshipManager: 'Arjun Patel',
        npaDate: '2024-02-20',
        lastPaymentDate: '2024-01-15',
        nextActionDate: '2024-11-25',
        recoveryStage: 'legal',
        securityValue: 4500000,
        provisioning: 1050000,
        createdAt: '2022-08-20T09:15:00Z',
        updatedAt: '2024-10-18T16:45:00Z'
    },
    {
        id: '3',
        accountNumber: 'NPA003',
        borrowerName: 'Amit Singh',
        borrowerId: 'PAN111222333',
        contactNumber: '+91-7654321098',
        email: 'amit.singh@email.com',
        loanType: 'personal_loan',
        originalLoanAmount: 800000,
        outstandingAmount: 650000,
        overdueAmount: 85000,
        daysPastDue: 450,
        npaCategory: 'loss',
        status: 'written_off',
        branchCode: 'BLR003',
        branchName: 'Bangalore Tech Branch',
        relationshipManager: 'Kavya Nair',
        npaDate: '2023-09-10',
        lastPaymentDate: '2023-07-20',
        nextActionDate: '2024-12-01',
        recoveryStage: 'auction',
        securityValue: 400000,
        provisioning: 650000,
        createdAt: '2022-12-05T11:20:00Z',
        updatedAt: '2024-10-15T12:30:00Z'
    }
];

// Mock Recovery Actions
export const mockRecoveryActions: RecoveryAction[] = [
    {
        id: '1',
        accountId: '1',
        actionType: 'notice',
        description: 'Sent legal notice for overdue payment',
        actionDate: '2024-10-15',
        dueDate: '2024-11-15',
        assignedTo: 'Legal Team',
        status: 'completed',
        notes: 'Notice delivered successfully',
        documents: ['notice_001.pdf'],
        createdAt: '2024-10-15T09:00:00Z',
        updatedAt: '2024-10-15T15:30:00Z'
    },
    {
        id: '2',
        accountId: '2',
        actionType: 'legal',
        description: 'File recovery suit',
        actionDate: '2024-11-01',
        dueDate: '2024-12-01',
        assignedTo: 'M/s Legal Associates',
        status: 'pending',
        amount: 4200000,
        notes: 'Court filing in progress',
        documents: ['suit_documents.pdf', 'security_valuation.pdf'],
        createdAt: '2024-10-20T10:00:00Z',
        updatedAt: '2024-10-20T10:00:00Z'
    }
];

// Mock Payment History
export const mockPaymentHistory: PaymentHistory[] = [
    {
        id: '1',
        accountId: '1',
        paymentDate: '2024-04-10',
        amount: 25000,
        paymentMethod: 'online',
        transactionId: 'TXN123456789',
        notes: 'Partial payment received',
        createdAt: '2024-04-10T14:30:00Z'
    },
    {
        id: '2',
        accountId: '2',
        paymentDate: '2024-01-15',
        amount: 100000,
        paymentMethod: 'rtgs',
        transactionId: 'RTGS987654321',
        notes: 'Interest payment',
        createdAt: '2024-01-15T10:45:00Z'
    }
];

// Mock Dashboard Metrics
export const mockDashboardMetrics: DashboardMetrics = {
    totalNPAs: {
        count: 1247,
        amount: 18540000000, // 1,854 Crores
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
        amount: 5562000000, // 556.2 Crores
        percentage: 30.0,
        percentageChange: 1.2
    },
    averageDaysPastDue: {
        current: 285,
        previous: 292,
        percentageChange: -2.4
    },
    totalOutstanding: {
        amount: 22625000000, // 2,262.5 Crores
        percentageChange: -1.8
    }
};

// Mock Trend Data
const generateTrendData = (baseValue: number, points: number = 12): TrendDataPoint[] => {
    const data: TrendDataPoint[] = [];
    const today = new Date();

    for (let i = points - 1; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
        data.push({
            date: date.toISOString().split('T')[0],
            value: Math.round(baseValue * (1 + variation))
        });
    }

    return data;
};

export const mockNPATrendData: NPATrendData = {
    overall: generateTrendData(1247),
    byCategory: {
        substandard: generateTrendData(623),
        doubtful: generateTrendData(374),
        loss: generateTrendData(250)
    },
    recovery: generateTrendData(42.3)
};

// Mock Category Breakdown
export const mockCategoryBreakdown: CategoryBreakdown[] = [
    {
        category: 'substandard',
        count: 623,
        amount: 7416000000, // 741.6 Crores
        percentage: 40.0,
        color: '#f59e0b'
    },
    {
        category: 'doubtful',
        count: 374,
        amount: 6676800000, // 667.68 Crores
        percentage: 36.0,
        color: '#ef4444'
    },
    {
        category: 'loss',
        count: 250,
        amount: 4447200000, // 444.72 Crores
        percentage: 24.0,
        color: '#dc2626'
    }
];

// Mock Loan Type Breakdown
export const mockLoanTypeBreakdown: LoanTypeBreakdown[] = [
    {
        loanType: 'home_loan',
        count: 387,
        amount: 7416000000,
        percentage: 40.0,
        color: '#3b82f6'
    },
    {
        loanType: 'business_loan',
        count: 312,
        amount: 5562000000,
        percentage: 30.0,
        color: '#10b981'
    },
    {
        loanType: 'personal_loan',
        count: 249,
        amount: 2781000000,
        percentage: 15.0,
        color: '#f59e0b'
    },
    {
        loanType: 'auto_loan',
        count: 186,
        amount: 1854000000,
        percentage: 10.0,
        color: '#8b5cf6'
    },
    {
        loanType: 'agriculture_loan',
        count: 75,
        amount: 741600000,
        percentage: 4.0,
        color: '#06b6d4'
    },
    {
        loanType: 'education_loan',
        count: 38,
        amount: 185400000,
        percentage: 1.0,
        color: '#84cc16'
    }
];

// Mock Status Breakdown
export const mockStatusBreakdown: StatusBreakdown[] = [
    {
        status: 'recovery_initiated',
        count: 498,
        amount: 9270000000,
        percentage: 50.0,
        color: '#3b82f6'
    },
    {
        status: 'legal_action',
        count: 374,
        amount: 5562000000,
        percentage: 30.0,
        color: '#ef4444'
    },
    {
        status: 'active',
        count: 249,
        amount: 2781000000,
        percentage: 15.0,
        color: '#10b981'
    },
    {
        status: 'written_off',
        count: 87,
        amount: 741600000,
        percentage: 4.0,
        color: '#6b7280'
    },
    {
        status: 'recovered',
        count: 39,
        amount: 185400000,
        percentage: 1.0,
        color: '#059669'
    }
];

// Mock Branch Performance
export const mockBranchPerformance: BranchPerformance[] = [
    {
        branchCode: 'DEL001',
        branchName: 'Delhi Main Branch',
        totalNPAs: 89,
        totalAmount: 1670400000,
        npaRatio: 7.2,
        recoveryRate: 45.8,
        ranking: 1
    },
    {
        branchCode: 'MUM002',
        branchName: 'Mumbai Corporate Branch',
        totalNPAs: 156,
        totalAmount: 2893200000,
        npaRatio: 8.9,
        recoveryRate: 38.7,
        ranking: 2
    },
    {
        branchCode: 'BLR003',
        branchName: 'Bangalore Tech Branch',
        totalNPAs: 123,
        totalAmount: 2224400000,
        npaRatio: 9.1,
        recoveryRate: 42.1,
        ranking: 3
    }
];

// Mock Recent Alerts
export const mockRecentAlerts: RecentAlert[] = [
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
    },
    {
        id: '3',
        type: 'recovery_opportunity',
        severity: 'medium',
        title: 'Recovery Opportunity',
        message: 'Borrower for account NPA003 has shown interest in settlement',
        accountId: '3',
        accountNumber: 'NPA003',
        createdAt: '2024-10-18T11:45:00Z',
        isRead: true
    }
];

// Mock Quick Actions
export const mockQuickActions: QuickAction[] = [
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
    },
    {
        id: '3',
        title: 'Settlement Opportunities',
        description: 'Accounts ready for settlement discussions',
        icon: 'Handshake',
        href: '/recovery?stage=settlement',
        count: 12,
        badge: {
            text: 'Opportunity',
            variant: 'default'
        }
    },
    {
        id: '4',
        title: 'Generate Report',
        description: 'Create custom NPA analytics report',
        icon: 'FileText',
        href: '/analytics'
    }
];

// Complete Dashboard Response
export const mockDashboardResponse: DashboardResponse = {
    metrics: mockDashboardMetrics,
    trends: mockNPATrendData,
    categoryBreakdown: mockCategoryBreakdown,
    loanTypeBreakdown: mockLoanTypeBreakdown,
    statusBreakdown: mockStatusBreakdown,
    branchPerformance: mockBranchPerformance,
    recentAlerts: mockRecentAlerts,
    quickActions: mockQuickActions,
    lastUpdated: new Date().toISOString()
};

// Mock Portfolio Response
export const mockPortfolioResponse: NPAPortfolioResponse = {
    accounts: mockNPAAccounts,
    totalCount: 1247,
    totalOutstanding: 18540000000,
    averageDaysPastDue: 285,
    categories: {
        substandard: { count: 623, amount: 7416000000 },
        doubtful: { count: 374, amount: 6676800000 },
        loss: { count: 250, amount: 4447200000 }
    }
};
