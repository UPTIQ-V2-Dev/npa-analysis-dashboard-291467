export const STORAGE_KEYS = {
    AUTH_TOKEN: 'auth_token',
    REFRESH_TOKEN: 'refresh_token',
    USER_DATA: 'user_data'
} as const;

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

// NPA-specific constants
export const NPA_CATEGORIES = {
    SUBSTANDARD: 'substandard',
    DOUBTFUL: 'doubtful',
    LOSS: 'loss'
} as const;

export const NPA_STATUS = {
    ACTIVE: 'active',
    RECOVERY_INITIATED: 'recovery_initiated',
    LEGAL_ACTION: 'legal_action',
    WRITTEN_OFF: 'written_off',
    RECOVERED: 'recovered'
} as const;

export const LOAN_TYPES = {
    HOME_LOAN: 'home_loan',
    PERSONAL_LOAN: 'personal_loan',
    AUTO_LOAN: 'auto_loan',
    BUSINESS_LOAN: 'business_loan',
    AGRICULTURE_LOAN: 'agriculture_loan',
    EDUCATION_LOAN: 'education_loan'
} as const;

export const RECOVERY_STAGES = {
    NOTICE: 'notice',
    DEMAND: 'demand',
    LEGAL: 'legal',
    AUCTION: 'auction',
    SETTLEMENT: 'settlement'
} as const;

export const ALERT_TYPES = {
    OVERDUE_ACTION: 'overdue_action',
    HIGH_VALUE_ACCOUNT: 'high_value_account',
    ESCALATION_REQUIRED: 'escalation_required',
    RECOVERY_OPPORTUNITY: 'recovery_opportunity'
} as const;

export const ALERT_SEVERITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    CRITICAL: 'critical'
} as const;
