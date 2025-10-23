import type { NPAAccount, NPACategory } from '@/types/npa';

/**
 * Calculate NPA ratio as a percentage
 */
export const calculateNPARatio = (totalNPAAmount: number, totalLoanPortfolio: number): number => {
    if (totalLoanPortfolio === 0) return 0;
    return (totalNPAAmount / totalLoanPortfolio) * 100;
};

/**
 * Calculate recovery rate as a percentage
 */
export const calculateRecoveryRate = (recoveredAmount: number, totalNPAAmount: number): number => {
    if (totalNPAAmount === 0) return 0;
    return (recoveredAmount / totalNPAAmount) * 100;
};

/**
 * Calculate provisioning amount based on NPA category
 */
export const calculateProvisioning = (
    outstandingAmount: number,
    category: NPACategory,
    securityValue?: number
): number => {
    const unsecuredAmount = Math.max(0, outstandingAmount - (securityValue || 0));

    switch (category) {
        case 'substandard':
            return unsecuredAmount * 0.15; // 15% provisioning
        case 'doubtful':
            // For doubtful assets, provisioning varies by age
            // Assuming 1-3 years doubtful: 30%
            return unsecuredAmount * 0.3;
        case 'loss':
            return unsecuredAmount * 1.0; // 100% provisioning
        default:
            return 0;
    }
};

/**
 * Calculate total provisioning for multiple accounts
 */
export const calculateTotalProvisioning = (accounts: NPAAccount[]): number => {
    return accounts.reduce((total, account) => {
        return total + calculateProvisioning(account.outstandingAmount, account.npaCategory, account.securityValue);
    }, 0);
};

/**
 * Calculate NPA aging buckets
 */
export const calculateAgingBuckets = (accounts: NPAAccount[]) => {
    const buckets = {
        '90-180': { count: 0, amount: 0 },
        '180-365': { count: 0, amount: 0 },
        '365-730': { count: 0, amount: 0 },
        '730+': { count: 0, amount: 0 }
    };

    accounts.forEach(account => {
        const { daysPastDue, outstandingAmount } = account;

        if (daysPastDue >= 90 && daysPastDue < 180) {
            buckets['90-180'].count++;
            buckets['90-180'].amount += outstandingAmount;
        } else if (daysPastDue >= 180 && daysPastDue < 365) {
            buckets['180-365'].count++;
            buckets['180-365'].amount += outstandingAmount;
        } else if (daysPastDue >= 365 && daysPastDue < 730) {
            buckets['365-730'].count++;
            buckets['365-730'].amount += outstandingAmount;
        } else if (daysPastDue >= 730) {
            buckets['730+'].count++;
            buckets['730+'].amount += outstandingAmount;
        }
    });

    return buckets;
};

/**
 * Calculate collection efficiency
 */
export const calculateCollectionEfficiency = (collectionsThisMonth: number, demandThisMonth: number): number => {
    if (demandThisMonth === 0) return 0;
    return (collectionsThisMonth / demandThisMonth) * 100;
};

/**
 * Calculate write-off percentage
 */
export const calculateWriteOffPercentage = (writtenOffAmount: number, totalNPAAmount: number): number => {
    if (totalNPAAmount === 0) return 0;
    return (writtenOffAmount / totalNPAAmount) * 100;
};

/**
 * Calculate security coverage ratio
 */
export const calculateSecurityCoverage = (securityValue: number, outstandingAmount: number): number => {
    if (outstandingAmount === 0) return 0;
    return (securityValue / outstandingAmount) * 100;
};

/**
 * Calculate average security coverage for portfolio
 */
export const calculateAverageSecurityCoverage = (accounts: NPAAccount[]): number => {
    if (accounts.length === 0) return 0;

    const totalCoverage = accounts.reduce((sum, account) => {
        return sum + calculateSecurityCoverage(account.securityValue, account.outstandingAmount);
    }, 0);

    return totalCoverage / accounts.length;
};

/**
 * Calculate upgrade/downgrade movements
 */
export const calculateCategoryMovements = (previousAccounts: NPAAccount[], currentAccounts: NPAAccount[]) => {
    const movements = {
        upgrades: 0,
        downgrades: 0,
        newNPAs: 0,
        recovered: 0
    };

    // Create maps for easier lookup
    const prevMap = new Map(previousAccounts.map(acc => [acc.id, acc]));
    const currMap = new Map(currentAccounts.map(acc => [acc.id, acc]));

    // Check for upgrades and downgrades
    currentAccounts.forEach(currentAcc => {
        const prevAcc = prevMap.get(currentAcc.id);
        if (prevAcc) {
            const prevCategoryValue = getCategoryValue(prevAcc.npaCategory);
            const currCategoryValue = getCategoryValue(currentAcc.npaCategory);

            if (currCategoryValue < prevCategoryValue) {
                movements.upgrades++;
            } else if (currCategoryValue > prevCategoryValue) {
                movements.downgrades++;
            }
        } else {
            movements.newNPAs++;
        }
    });

    // Check for recovered accounts
    previousAccounts.forEach(prevAcc => {
        if (!currMap.has(prevAcc.id)) {
            movements.recovered++;
        }
    });

    return movements;
};

/**
 * Helper function to assign numeric values to NPA categories
 */
const getCategoryValue = (category: NPACategory): number => {
    switch (category) {
        case 'substandard':
            return 1;
        case 'doubtful':
            return 2;
        case 'loss':
            return 3;
        default:
            return 0;
    }
};

/**
 * Calculate portfolio concentration risk
 */
export const calculateConcentrationRisk = (accounts: NPAAccount[]) => {
    const totalOutstanding = accounts.reduce((sum, acc) => sum + acc.outstandingAmount, 0);

    // Group by borrower
    const borrowerConcentration = accounts.reduce(
        (groups, account) => {
            const key = account.borrowerId;
            if (!groups[key]) {
                groups[key] = { count: 0, amount: 0, borrowerName: account.borrowerName };
            }
            groups[key].count++;
            groups[key].amount += account.outstandingAmount;
            return groups;
        },
        {} as Record<string, { count: number; amount: number; borrowerName: string }>
    );

    // Group by branch
    const branchConcentration = accounts.reduce(
        (groups, account) => {
            const key = account.branchCode;
            if (!groups[key]) {
                groups[key] = { count: 0, amount: 0, branchName: account.branchName };
            }
            groups[key].count++;
            groups[key].amount += account.outstandingAmount;
            return groups;
        },
        {} as Record<string, { count: number; amount: number; branchName: string }>
    );

    // Calculate top concentrations
    const topBorrowers = Object.entries(borrowerConcentration)
        .map(([id, data]) => ({
            borrowerId: id,
            borrowerName: data.borrowerName,
            amount: data.amount,
            percentage: (data.amount / totalOutstanding) * 100,
            count: data.count
        }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 10);

    const topBranches = Object.entries(branchConcentration)
        .map(([code, data]) => ({
            branchCode: code,
            branchName: data.branchName,
            amount: data.amount,
            percentage: (data.amount / totalOutstanding) * 100,
            count: data.count
        }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 10);

    return {
        topBorrowers,
        topBranches,
        totalOutstanding
    };
};

/**
 * Calculate expected recovery based on historical data and account characteristics
 */
export const calculateExpectedRecovery = (account: NPAAccount): number => {
    let baseRecoveryRate = 0;

    // Base recovery rate by category
    switch (account.npaCategory) {
        case 'substandard':
            baseRecoveryRate = 0.6;
            break;
        case 'doubtful':
            baseRecoveryRate = 0.3;
            break;
        case 'loss':
            baseRecoveryRate = 0.1;
            break;
    }

    // Adjust based on security coverage
    const securityCoverage = calculateSecurityCoverage(account.securityValue, account.outstandingAmount);
    if (securityCoverage > 100) {
        baseRecoveryRate += 0.2; // Increase by 20% if fully secured
    } else if (securityCoverage > 50) {
        baseRecoveryRate += 0.1; // Increase by 10% if partially secured
    }

    // Adjust based on age
    if (account.daysPastDue > 730) {
        baseRecoveryRate *= 0.7; // Reduce by 30% for very old accounts
    } else if (account.daysPastDue > 365) {
        baseRecoveryRate *= 0.85; // Reduce by 15% for old accounts
    }

    // Cap at 100%
    baseRecoveryRate = Math.min(baseRecoveryRate, 1);

    return account.outstandingAmount * baseRecoveryRate;
};
