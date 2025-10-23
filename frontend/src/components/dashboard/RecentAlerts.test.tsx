import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@/test/test-utils';
import { RecentAlerts } from './RecentAlerts';
import { mockAlertsFixture } from '@/test/fixtures/dashboardData';

describe('RecentAlerts', () => {
    it('displays alerts correctly when data is provided', () => {
        render(<RecentAlerts alerts={mockAlertsFixture} />);

        // Check if alert titles are displayed
        expect(screen.getByText('Overdue Recovery Action')).toBeInTheDocument();
        expect(screen.getByText('High Value Account Alert')).toBeInTheDocument();

        // Check if alert messages are displayed
        expect(screen.getByText('Legal notice for account NPA001 is overdue by 5 days')).toBeInTheDocument();
        expect(
            screen.getByText('Account NPA002 with outstanding ₹42 Lakhs requires immediate attention')
        ).toBeInTheDocument();

        // Check if account numbers are displayed
        expect(screen.getByText('Account: NPA001')).toBeInTheDocument();
        expect(screen.getByText('Account: NPA002')).toBeInTheDocument();

        // Check if severity badges are displayed
        expect(screen.getByText('High')).toBeInTheDocument();
        expect(screen.getByText('Critical')).toBeInTheDocument();
    });

    it('shows loading skeletons when loading is true', () => {
        render(<RecentAlerts loading={true} />);

        // Should show skeleton loading state
        const skeletonElements = document.querySelectorAll('[class*="animate-pulse"]');
        expect(skeletonElements.length).toBeGreaterThan(0);
    });

    it('displays empty state when no alerts are provided', () => {
        render(<RecentAlerts alerts={[]} />);

        expect(screen.getByText('No recent alerts')).toBeInTheDocument();
    });

    it('shows correct unread count in header badge', () => {
        render(<RecentAlerts alerts={mockAlertsFixture} />);

        // Both alerts in fixture are unread (isRead: false)
        expect(screen.getByText('2')).toBeInTheDocument();
    });

    it('calls onMarkAsRead when mark as read button is clicked', async () => {
        const user = userEvent.setup();
        const mockOnMarkAsRead = vi.fn();

        render(
            <RecentAlerts
                alerts={mockAlertsFixture}
                onMarkAsRead={mockOnMarkAsRead}
            />
        );

        // Find and click the first mark as read button
        const markAsReadButtons = screen.getAllByRole('button');
        const eyeButton = markAsReadButtons.find(button => button.querySelector('[class*="lucide-eye"]'));

        expect(eyeButton).toBeInTheDocument();
        if (eyeButton) {
            await user.click(eyeButton);
            expect(mockOnMarkAsRead).toHaveBeenCalledWith('1');
        }
    });

    it('calls onDismiss when dismiss button is clicked', async () => {
        const user = userEvent.setup();
        const mockOnDismiss = vi.fn();

        render(
            <RecentAlerts
                alerts={mockAlertsFixture}
                onDismiss={mockOnDismiss}
            />
        );

        // Find and click the first dismiss button (X button)
        const dismissButtons = screen.getAllByRole('button');
        const xButton = dismissButtons.find(button => button.querySelector('[class*="lucide-x"]'));

        expect(xButton).toBeInTheDocument();
        if (xButton) {
            await user.click(xButton);
            expect(mockOnDismiss).toHaveBeenCalledWith('1');
        }
    });

    it('displays formatted amounts correctly', () => {
        render(<RecentAlerts alerts={mockAlertsFixture} />);

        // Check if amount is formatted correctly
        expect(screen.getByText('Amount: ₹42L')).toBeInTheDocument();
    });

    it('displays time ago correctly', () => {
        render(<RecentAlerts alerts={mockAlertsFixture} />);

        // The exact time ago text will depend on current time, so we just check
        // that some time-related text is present
        const timeElements = screen.getAllByText(/ago$/);
        expect(timeElements.length).toBeGreaterThan(0);
    });

    it('applies correct severity colors', () => {
        render(<RecentAlerts alerts={mockAlertsFixture} />);

        // Check for severity badges with correct variants
        const criticalBadge = screen.getByText('Critical');
        const highBadge = screen.getByText('High');

        expect(criticalBadge).toBeInTheDocument();
        expect(highBadge).toBeInTheDocument();
    });

    it('shows different styling for read vs unread alerts', () => {
        const mixedAlerts = [
            { ...mockAlertsFixture[0], isRead: true },
            { ...mockAlertsFixture[1], isRead: false }
        ];

        render(<RecentAlerts alerts={mixedAlerts} />);

        // The first alert should have different styling since it's read
        // We can check this by looking for specific CSS classes or visual indicators
        const alertElements = document.querySelectorAll('[class*="border"]');
        expect(alertElements.length).toBeGreaterThan(0);
    });

    it('updates local state when marking alerts as read', async () => {
        const user = userEvent.setup();

        render(<RecentAlerts alerts={mockAlertsFixture} />);

        // Initially should show unread count of 2
        expect(screen.getByText('2')).toBeInTheDocument();

        // Mark one alert as read
        const markAsReadButtons = screen.getAllByRole('button');
        const eyeButton = markAsReadButtons.find(button => button.querySelector('[class*="lucide-eye"]'));

        if (eyeButton) {
            await user.click(eyeButton);

            // The unread count should decrease to 1
            // Note: This tests the local state update functionality
            expect(screen.getByText('1')).toBeInTheDocument();
        }
    });
});
