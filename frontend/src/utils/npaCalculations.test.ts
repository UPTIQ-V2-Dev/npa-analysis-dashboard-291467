import { describe, it, expect } from 'vitest';
import {
    calculateNPARatio,
    calculateRecoveryRate,
    calculateProvisioning,
    calculateAgingBuckets,
    calculateSecurityCoverage,
    calculateExpectedRecovery
} from './npaCalculations';
import type { NPAAccount } from '@/types/npa';

describe('calculateNPARatio', () => {
    it('calculates NPA ratio correctly', () => {
        expect(calculateNPARatio(1000000, 10000000)).toBe(10);
        expect(calculateNPARatio(250000, 1000000)).toBe(25);
    });

    it('returns 0 when total loan portfolio is 0', () => {
        expect(calculateNPARatio(1000000, 0)).toBe(0);
    });

    it('handles zero NPA amount', () => {
        expect(calculateNPARatio(0, 1000000)).toBe(0);
    });
});

describe('calculateRecoveryRate', () => {
    it('calculates recovery rate correctly', () => {
        expect(calculateRecoveryRate(400000, 1000000)).toBe(40);
        expect(calculateRecoveryRate(750000, 1000000)).toBe(75);
    });

    it('returns 0 when total NPA amount is 0', () => {
        expect(calculateRecoveryRate(100000, 0)).toBe(0);
    });

    it('handles zero recovered amount', () => {
        expect(calculateRecoveryRate(0, 1000000)).toBe(0);
    });
});

describe('calculateProvisioning', () => {
    it('calculates provisioning for substandard assets', () => {
        // 15% provisioning for substandard
        expect(calculateProvisioning(1000000, 'substandard')).toBe(150000);
    });

    it('calculates provisioning for doubtful assets', () => {
        // 30% provisioning for doubtful
        expect(calculateProvisioning(1000000, 'doubtful')).toBe(300000);
    });

    it('calculates provisioning for loss assets', () => {
        // 100% provisioning for loss
        expect(calculateProvisioning(1000000, 'loss')).toBe(1000000);
    });

    it('considers security value in provisioning calculation', () => {
        // Only unsecured portion needs provisioning
        const outstanding = 1000000;
        const security = 600000;
        const unsecured = outstanding - security; // 400000

        expect(calculateProvisioning(outstanding, 'substandard', security)).toBe(unsecured * 0.15);
    });

    it('handles cases where security exceeds outstanding', () => {
        const outstanding = 500000;
        const security = 700000;

        // Should result in 0 provisioning
        expect(calculateProvisioning(outstanding, 'substandard', security)).toBe(0);
    });
});

describe('calculateSecurityCoverage', () => {
    it('calculates security coverage ratio correctly', () => {
        expect(calculateSecurityCoverage(800000, 1000000)).toBe(80);
        expect(calculateSecurityCoverage(1200000, 1000000)).toBe(120);
    });

    it('returns 0 when outstanding amount is 0', () => {
        expect(calculateSecurityCoverage(500000, 0)).toBe(0);
    });

    it('handles zero security value', () => {
        expect(calculateSecurityCoverage(0, 1000000)).toBe(0);
    });
});

describe('calculateAgingBuckets', () => {
    const mockAccounts: NPAAccount[] = [
        {
            id: '1',
            daysPastDue: 120,
            outstandingAmount: 1000000,
            // ... other required fields with mock values
            accountNumber: 'NPA001',
            borrowerName: 'Test Borrower 1',
            borrowerId: 'PAN123',
            contactNumber: '+91-9876543210',
            email: 'test@email.com',
            loanType: 'home_loan',
            originalLoanAmount: 2000000,
            overdueAmount: 100000,
            npaCategory: 'substandard',
            status: 'recovery_initiated',
            branchCode: 'DEL001',
            branchName: 'Delhi Branch',
            relationshipManager: 'Manager 1',
            npaDate: '2024-01-01',
            lastPaymentDate: '2024-06-01',
            nextActionDate: '2024-12-01',
            recoveryStage: 'notice',
            securityValue: 1500000,
            provisioning: 150000,
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2024-10-01T00:00:00Z'
        },
        {
            id: '2',
            daysPastDue: 400,
            outstandingAmount: 2000000,
            // ... other required fields with mock values
            accountNumber: 'NPA002',
            borrowerName: 'Test Borrower 2',
            borrowerId: 'PAN456',
            contactNumber: '+91-9876543211',
            email: 'test2@email.com',
            loanType: 'business_loan',
            originalLoanAmount: 3000000,
            overdueAmount: 200000,
            npaCategory: 'doubtful',
            status: 'legal_action',
            branchCode: 'MUM002',
            branchName: 'Mumbai Branch',
            relationshipManager: 'Manager 2',
            npaDate: '2023-01-01',
            lastPaymentDate: '2023-06-01',
            nextActionDate: '2024-12-15',
            recoveryStage: 'legal',
            securityValue: 2500000,
            provisioning: 600000,
            createdAt: '2022-01-01T00:00:00Z',
            updatedAt: '2024-10-01T00:00:00Z'
        },
        {
            id: '3',
            daysPastDue: 800,
            outstandingAmount: 500000,
            // ... other required fields with mock values
            accountNumber: 'NPA003',
            borrowerName: 'Test Borrower 3',
            borrowerId: 'PAN789',
            contactNumber: '+91-9876543212',
            email: 'test3@email.com',
            loanType: 'personal_loan',
            originalLoanAmount: 800000,
            overdueAmount: 50000,
            npaCategory: 'loss',
            status: 'written_off',
            branchCode: 'BLR003',
            branchName: 'Bangalore Branch',
            relationshipManager: 'Manager 3',
            npaDate: '2022-01-01',
            lastPaymentDate: '2022-06-01',
            nextActionDate: '2024-12-30',
            recoveryStage: 'auction',
            securityValue: 300000,
            provisioning: 500000,
            createdAt: '2021-01-01T00:00:00Z',
            updatedAt: '2024-10-01T00:00:00Z'
        }
    ];

    it('categorizes accounts into aging buckets correctly', () => {
        const result = calculateAgingBuckets(mockAccounts);

        // Account 1: 120 days (90-180 bucket)
        expect(result['90-180'].count).toBe(1);
        expect(result['90-180'].amount).toBe(1000000);

        // Account 2: 400 days (365-730 bucket)
        expect(result['365-730'].count).toBe(1);
        expect(result['365-730'].amount).toBe(2000000);

        // Account 3: 800 days (730+ bucket)
        expect(result['730+'].count).toBe(1);
        expect(result['730+'].amount).toBe(500000);

        // Other buckets should be empty
        expect(result['180-365'].count).toBe(0);
        expect(result['180-365'].amount).toBe(0);
    });

    it('handles empty account list', () => {
        const result = calculateAgingBuckets([]);

        Object.values(result).forEach(bucket => {
            expect(bucket.count).toBe(0);
            expect(bucket.amount).toBe(0);
        });
    });
});

describe('calculateExpectedRecovery', () => {
    const mockAccount: NPAAccount = {
        id: '1',
        daysPastDue: 200,
        outstandingAmount: 1000000,
        npaCategory: 'substandard',
        securityValue: 800000,
        // ... other required fields
        accountNumber: 'NPA001',
        borrowerName: 'Test Borrower',
        borrowerId: 'PAN123',
        contactNumber: '+91-9876543210',
        email: 'test@email.com',
        loanType: 'home_loan',
        originalLoanAmount: 1500000,
        overdueAmount: 100000,
        status: 'recovery_initiated',
        branchCode: 'DEL001',
        branchName: 'Delhi Branch',
        relationshipManager: 'Manager',
        npaDate: '2024-01-01',
        lastPaymentDate: '2024-06-01',
        nextActionDate: '2024-12-01',
        recoveryStage: 'notice',
        provisioning: 150000,
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2024-10-01T00:00:00Z'
    };

    it('calculates expected recovery for substandard account', () => {
        const result = calculateExpectedRecovery(mockAccount);

        // Base rate for substandard: 60%
        // Partially secured (80% coverage): +10%
        // Total: 70% of outstanding
        expect(result).toBe(700000);
    });

    it('adjusts for fully secured accounts', () => {
        const securedAccount = {
            ...mockAccount,
            securityValue: 1200000 // 120% security coverage
        };

        const result = calculateExpectedRecovery(securedAccount);

        // Base rate: 60% + 20% for full security = 80%
        expect(result).toBe(800000);
    });

    it('adjusts for very old accounts', () => {
        const oldAccount = {
            ...mockAccount,
            daysPastDue: 750, // Very old account
            securityValue: 0 // No security
        };

        const result = calculateExpectedRecovery(oldAccount);

        // Base rate: 60% * 0.7 (30% reduction for age) = 42%
        expect(result).toBe(420000);
    });

    it('handles loss category accounts', () => {
        const lossAccount = {
            ...mockAccount,
            npaCategory: 'loss' as const,
            securityValue: 0
        };

        const result = calculateExpectedRecovery(lossAccount);

        // Base rate for loss: 10%
        expect(result).toBe(100000);
    });

    it('caps recovery rate at 100%', () => {
        const account = {
            ...mockAccount,
            npaCategory: 'substandard' as const,
            securityValue: 2000000, // Very high security
            daysPastDue: 150 // Not very old
        };

        const result = calculateExpectedRecovery(account);

        // Should not exceed 100% of outstanding
        expect(result).toBeLessThanOrEqual(1000000);
    });
});
