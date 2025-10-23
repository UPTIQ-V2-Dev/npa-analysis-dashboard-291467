/**
 * Format currency in Indian Rupees
 */
export const formatCurrency = (
    amount: number,
    options?: {
        showDecimals?: boolean;
        showSymbol?: boolean;
        shortForm?: boolean;
    }
): string => {
    const { showDecimals = false, showSymbol = true, shortForm = false } = options || {};

    if (shortForm) {
        return formatCurrencyShort(amount, showSymbol);
    }

    const formatted = new Intl.NumberFormat('en-IN', {
        style: showSymbol ? 'currency' : 'decimal',
        currency: 'INR',
        minimumFractionDigits: showDecimals ? 2 : 0,
        maximumFractionDigits: showDecimals ? 2 : 0
    }).format(amount);

    return showSymbol ? formatted : `₹${formatted}`;
};

/**
 * Format currency in short form (Lakhs, Crores)
 */
export const formatCurrencyShort = (amount: number, showSymbol: boolean = true): string => {
    const symbol = showSymbol ? '₹' : '';

    if (amount >= 10000000) {
        // 1 Crore
        return `${symbol}${(amount / 10000000).toFixed(1)}Cr`;
    } else if (amount >= 100000) {
        // 1 Lakh
        return `${symbol}${(amount / 100000).toFixed(1)}L`;
    } else if (amount >= 1000) {
        // 1 Thousand
        return `${symbol}${(amount / 1000).toFixed(1)}K`;
    }

    return `${symbol}${amount.toLocaleString('en-IN')}`;
};

/**
 * Format percentage with specified decimal places
 */
export const formatPercentage = (value: number, decimals: number = 1): string => {
    return `${value.toFixed(decimals)}%`;
};

/**
 * Format percentage change with color indicator
 */
export const formatPercentageChange = (
    change: number,
    options?: {
        showSign?: boolean;
        decimals?: number;
    }
): { text: string; trend: 'up' | 'down' | 'neutral' } => {
    const { showSign = true, decimals = 1 } = options || {};

    const sign = showSign ? (change > 0 ? '+' : '') : '';
    const text = `${sign}${change.toFixed(decimals)}%`;

    let trend: 'up' | 'down' | 'neutral' = 'neutral';
    if (change > 0) trend = 'up';
    else if (change < 0) trend = 'down';

    return { text, trend };
};

/**
 * Format number with Indian number system
 */
export const formatNumber = (
    num: number,
    options?: {
        shortForm?: boolean;
        decimals?: number;
    }
): string => {
    const { shortForm = false, decimals = 0 } = options || {};

    if (shortForm) {
        if (num >= 10000000) {
            // 1 Crore
            return `${(num / 10000000).toFixed(1)}Cr`;
        } else if (num >= 100000) {
            // 1 Lakh
            return `${(num / 100000).toFixed(1)}L`;
        } else if (num >= 1000) {
            // 1 Thousand
            return `${(num / 1000).toFixed(1)}K`;
        }
    }

    return new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(num);
};

/**
 * Format days with proper pluralization
 */
export const formatDays = (days: number): string => {
    if (days === 1) return '1 day';
    return `${days} days`;
};

/**
 * Format date in different formats
 */
export const formatDate = (
    date: string | Date,
    format: 'short' | 'medium' | 'long' | 'relative' = 'medium'
): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;

    switch (format) {
        case 'short':
            return dateObj.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: '2-digit',
                year: '2-digit'
            });

        case 'medium':
            return dateObj.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });

        case 'long':
            return dateObj.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
            });

        case 'relative':
            return formatRelativeDate(dateObj);

        default:
            return dateObj.toLocaleDateString('en-IN');
    }
};

/**
 * Format date relative to now (e.g., "2 days ago", "in 5 days")
 */
export const formatRelativeDate = (date: Date): string => {
    const now = new Date();
    const diffInMs = date.getTime() - now.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Tomorrow';
    if (diffInDays === -1) return 'Yesterday';
    if (diffInDays > 0) return `In ${diffInDays} days`;
    return `${Math.abs(diffInDays)} days ago`;
};

/**
 * Format time ago (e.g., "2 hours ago", "3 minutes ago")
 */
export const formatTimeAgo = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffInMs = now.getTime() - dateObj.getTime();

    const seconds = Math.floor(diffInMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
};

/**
 * Format account number with masking for security
 */
export const formatAccountNumber = (accountNumber: string, showLast: number = 4): string => {
    if (accountNumber.length <= showLast) return accountNumber;
    const masked = '*'.repeat(accountNumber.length - showLast);
    return `${masked}${accountNumber.slice(-showLast)}`;
};

/**
 * Format phone number
 */
export const formatPhoneNumber = (phone: string): string => {
    // Remove any non-digits
    const cleaned = phone.replace(/\D/g, '');

    // Format Indian mobile number
    if (cleaned.startsWith('91') && cleaned.length === 12) {
        return `+91-${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
    } else if (cleaned.length === 10) {
        return `+91-${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
    }

    return phone;
};
