export type NPACategory = 'substandard' | 'doubtful' | 'loss';
export type NPAStatus = 'active' | 'recovery_initiated' | 'legal_action' | 'written_off' | 'recovered';
export type LoanType =
    | 'home_loan'
    | 'personal_loan'
    | 'auto_loan'
    | 'business_loan'
    | 'agriculture_loan'
    | 'education_loan';
export type RecoveryStage = 'notice' | 'demand' | 'legal' | 'auction' | 'settlement';

export interface NPAAccount {
    id: string;
    accountNumber: string;
    borrowerName: string;
    borrowerId: string;
    contactNumber: string;
    email: string;
    loanType: LoanType;
    originalLoanAmount: number;
    outstandingAmount: number;
    overdueAmount: number;
    daysPastDue: number;
    npaCategory: NPACategory;
    status: NPAStatus;
    branchCode: string;
    branchName: string;
    relationshipManager: string;
    npaDate: string;
    lastPaymentDate: string;
    nextActionDate: string;
    recoveryStage: RecoveryStage;
    securityValue: number;
    provisioning: number;
    createdAt: string;
    updatedAt: string;
}

export interface NPAAccountSummary {
    id: string;
    accountNumber: string;
    borrowerName: string;
    loanType: LoanType;
    outstandingAmount: number;
    npaCategory: NPACategory;
    status: NPAStatus;
    daysPastDue: number;
    recoveryStage: RecoveryStage;
}

export interface RecoveryAction {
    id: string;
    accountId: string;
    actionType: 'notice' | 'call' | 'visit' | 'legal' | 'settlement' | 'auction';
    description: string;
    actionDate: string;
    dueDate: string;
    assignedTo: string;
    status: 'pending' | 'completed' | 'overdue' | 'cancelled';
    amount?: number;
    notes?: string;
    documents?: string[];
    createdAt: string;
    updatedAt: string;
}

export interface PaymentHistory {
    id: string;
    accountId: string;
    paymentDate: string;
    amount: number;
    paymentMethod: 'cash' | 'cheque' | 'online' | 'dd' | 'rtgs' | 'neft';
    transactionId: string;
    notes?: string;
    createdAt: string;
}

export interface NPAFilters {
    category?: NPACategory[];
    status?: NPAStatus[];
    loanType?: LoanType[];
    branchCode?: string[];
    recoveryStage?: RecoveryStage[];
    daysPastDueRange?: {
        min?: number;
        max?: number;
    };
    outstandingAmountRange?: {
        min?: number;
        max?: number;
    };
    dateRange?: {
        from?: string;
        to?: string;
    };
    relationshipManager?: string[];
    searchQuery?: string;
}

export interface NPAPortfolioResponse {
    accounts: NPAAccount[];
    totalCount: number;
    totalOutstanding: number;
    averageDaysPastDue: number;
    categories: {
        substandard: { count: number; amount: number };
        doubtful: { count: number; amount: number };
        loss: { count: number; amount: number };
    };
}
