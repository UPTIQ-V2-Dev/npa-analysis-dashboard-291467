import { describe, it, expect } from 'vitest';
import {
    formatCurrency,
    formatCurrencyShort,
    formatPercentage,
    formatPercentageChange,
    formatNumber,
    formatDays,
    formatDate,
    formatAccountNumber,
    formatPhoneNumber
} from './formatters';

describe('formatCurrency', () => {
    it('formats currency in Indian format with symbol', () => {
        expect(formatCurrency(1000000)).toBe('₹10,00,000');
        expect(formatCurrency(2500000)).toBe('₹25,00,000');
    });

    it('formats currency in short form', () => {
        expect(formatCurrency(100000, { shortForm: true })).toBe('₹1.0L');
        expect(formatCurrency(10000000, { shortForm: true })).toBe('₹1.0Cr');
        expect(formatCurrency(2500000, { shortForm: true })).toBe('₹25.0L');
    });

    it('formats currency without symbol when requested', () => {
        expect(formatCurrency(1000000, { showSymbol: false })).toBe('₹10,00,000');
    });

    it('shows decimals when requested', () => {
        expect(formatCurrency(1000000, { showDecimals: true })).toBe('₹10,00,000.00');
    });
});

describe('formatCurrencyShort', () => {
    it('formats amounts in crores correctly', () => {
        expect(formatCurrencyShort(10000000)).toBe('₹1.0Cr');
        expect(formatCurrencyShort(250000000)).toBe('₹25.0Cr');
    });

    it('formats amounts in lakhs correctly', () => {
        expect(formatCurrencyShort(100000)).toBe('₹1.0L');
        expect(formatCurrencyShort(2500000)).toBe('₹25.0L');
    });

    it('formats amounts in thousands correctly', () => {
        expect(formatCurrencyShort(1000)).toBe('₹1.0K');
        expect(formatCurrencyShort(25000)).toBe('₹25.0K');
    });

    it('formats small amounts without abbreviation', () => {
        expect(formatCurrencyShort(500)).toBe('₹500');
    });

    it('works without symbol when requested', () => {
        expect(formatCurrencyShort(10000000, false)).toBe('1.0Cr');
    });
});

describe('formatPercentage', () => {
    it('formats percentage with default decimal places', () => {
        expect(formatPercentage(25.567)).toBe('25.6%');
        expect(formatPercentage(8.2)).toBe('8.2%');
    });

    it('formats percentage with custom decimal places', () => {
        expect(formatPercentage(25.567, 2)).toBe('25.57%');
        expect(formatPercentage(8, 0)).toBe('8%');
    });
});

describe('formatPercentageChange', () => {
    it('formats positive changes correctly', () => {
        const result = formatPercentageChange(8.7);
        expect(result.text).toBe('+8.7%');
        expect(result.trend).toBe('up');
    });

    it('formats negative changes correctly', () => {
        const result = formatPercentageChange(-5.7);
        expect(result.text).toBe('-5.7%');
        expect(result.trend).toBe('down');
    });

    it('formats zero change as neutral', () => {
        const result = formatPercentageChange(0);
        expect(result.text).toBe('0.0%');
        expect(result.trend).toBe('neutral');
    });

    it('respects showSign option', () => {
        const result = formatPercentageChange(8.7, { showSign: false });
        expect(result.text).toBe('8.7%');
    });

    it('respects decimals option', () => {
        const result = formatPercentageChange(8.767, { decimals: 2 });
        expect(result.text).toBe('+8.77%');
    });
});

describe('formatNumber', () => {
    it('formats numbers in Indian format', () => {
        expect(formatNumber(1234567)).toBe('12,34,567');
        expect(formatNumber(1000)).toBe('1,000');
    });

    it('formats numbers in short form', () => {
        expect(formatNumber(10000000, { shortForm: true })).toBe('1.0Cr');
        expect(formatNumber(100000, { shortForm: true })).toBe('1.0L');
    });

    it('respects decimal places', () => {
        expect(formatNumber(1234.567, { decimals: 2 })).toBe('1,234.57');
    });
});

describe('formatDays', () => {
    it('formats singular day correctly', () => {
        expect(formatDays(1)).toBe('1 day');
    });

    it('formats plural days correctly', () => {
        expect(formatDays(5)).toBe('5 days');
        expect(formatDays(0)).toBe('0 days');
    });
});

describe('formatDate', () => {
    const testDate = new Date('2024-10-15T10:30:00Z');

    it('formats date in medium format by default', () => {
        const result = formatDate(testDate);
        expect(result).toMatch(/15.*Oct.*2024/);
    });

    it('formats date in short format', () => {
        const result = formatDate(testDate, 'short');
        expect(result).toMatch(/15\/10\/24/);
    });

    it('formats date in long format', () => {
        const result = formatDate(testDate, 'long');
        expect(result).toMatch(/15.*October.*2024/);
    });

    it('handles string dates', () => {
        const result = formatDate('2024-10-15', 'medium');
        expect(result).toMatch(/15.*Oct.*2024/);
    });
});

describe('formatAccountNumber', () => {
    it('masks account number correctly with default settings', () => {
        expect(formatAccountNumber('1234567890')).toBe('******7890');
    });

    it('respects custom showLast parameter', () => {
        expect(formatAccountNumber('1234567890', 6)).toBe('****567890');
    });

    it('returns original number if shorter than showLast', () => {
        expect(formatAccountNumber('123', 6)).toBe('123');
    });
});

describe('formatPhoneNumber', () => {
    it('formats Indian mobile number with country code', () => {
        expect(formatPhoneNumber('919876543210')).toBe('+91-98765-43210');
    });

    it('formats Indian mobile number without country code', () => {
        expect(formatPhoneNumber('9876543210')).toBe('+91-98765-43210');
    });

    it('handles invalid phone numbers gracefully', () => {
        expect(formatPhoneNumber('123')).toBe('123');
        expect(formatPhoneNumber('invalid')).toBe('invalid');
    });

    it('removes non-digit characters', () => {
        expect(formatPhoneNumber('+91-98765-43210')).toBe('+91-98765-43210');
    });
});
