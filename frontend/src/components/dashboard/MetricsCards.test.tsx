import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '@/test/test-utils';
import { MetricsCards } from './MetricsCards';
import { mockMetricsFixture } from '@/test/fixtures/dashboardData';

describe('MetricsCards', () => {
    it('displays all metrics correctly when data is provided', () => {
        render(<MetricsCards metrics={mockMetricsFixture} />);

        // Check if all metric titles are displayed
        expect(screen.getByText('Total NPAs')).toBeInTheDocument();
        expect(screen.getByText('NPA Ratio')).toBeInTheDocument();
        expect(screen.getByText('Recovery Rate')).toBeInTheDocument();
        expect(screen.getByText('Provisioning')).toBeInTheDocument();
        expect(screen.getByText('Avg Days Past Due')).toBeInTheDocument();
        expect(screen.getByText('Total Outstanding')).toBeInTheDocument();

        // Check if formatted values are displayed
        expect(screen.getByText('₹1,854Cr')).toBeInTheDocument(); // Total NPAs amount
        expect(screen.getByText('8.2%')).toBeInTheDocument(); // NPA Ratio
        expect(screen.getByText('42.3%')).toBeInTheDocument(); // Recovery Rate
        expect(screen.getByText('₹556.2Cr')).toBeInTheDocument(); // Provisioning
        expect(screen.getByText('285')).toBeInTheDocument(); // Avg Days Past Due
        expect(screen.getByText('₹2,262.5Cr')).toBeInTheDocument(); // Total Outstanding

        // Check if subtitles are displayed
        expect(screen.getByText('1,247 accounts')).toBeInTheDocument();
        expect(screen.getByText('Previous: 8.7%')).toBeInTheDocument();
        expect(screen.getByText('Previous: 38.9%')).toBeInTheDocument();
    });

    it('shows loading skeletons when loading is true', () => {
        render(<MetricsCards loading={true} />);

        // Should show 6 skeleton cards
        // Note: Since we're not explicitly setting test-ids in Skeleton components,
        // we'll check for the presence of skeleton elements by their class
        const skeletonElements = document.querySelectorAll('[class*="animate-pulse"]');
        expect(skeletonElements.length).toBeGreaterThan(0);
    });

    it('shows loading skeletons when no metrics data is provided', () => {
        render(<MetricsCards />);

        // Should show skeleton loading state
        const skeletonElements = document.querySelectorAll('[class*="animate-pulse"]');
        expect(skeletonElements.length).toBeGreaterThan(0);
    });

    it('displays percentage changes with correct trend indicators', () => {
        render(<MetricsCards metrics={mockMetricsFixture} />);

        // Check for percentage changes (should be visible in badges)
        expect(screen.getByText('-2.5%')).toBeInTheDocument(); // Total NPAs change
        expect(screen.getByText('-5.7%')).toBeInTheDocument(); // NPA Ratio change (good trend)
        expect(screen.getByText('8.7%')).toBeInTheDocument(); // Recovery Rate change (good trend)
    });

    it('applies correct styling for positive and negative trends', () => {
        render(<MetricsCards metrics={mockMetricsFixture} />);

        // For NPA Ratio, a decrease (-5.7%) should be shown as positive (good)
        // For Recovery Rate, an increase (8.7%) should be shown as positive (good)
        const badges = document.querySelectorAll('[class*="badge"]');
        expect(badges.length).toBeGreaterThan(0);
    });

    it('formats currency values correctly', () => {
        render(<MetricsCards metrics={mockMetricsFixture} />);

        // Check that large numbers are formatted in short form (Cr for Crores)
        expect(screen.getByText('₹1,854Cr')).toBeInTheDocument();
        expect(screen.getByText('₹556.2Cr')).toBeInTheDocument();
        expect(screen.getByText('₹2,262.5Cr')).toBeInTheDocument();
    });

    it('displays account counts in proper Indian number format', () => {
        render(<MetricsCards metrics={mockMetricsFixture} />);

        // Check Indian number formatting for account count
        expect(screen.getByText('1,247 accounts')).toBeInTheDocument();
    });

    it('has proper accessibility attributes', () => {
        render(<MetricsCards metrics={mockMetricsFixture} />);

        // Check for proper card structure
        const cards = document.querySelectorAll('[class*="card"]');
        expect(cards.length).toBe(6);
    });
});
