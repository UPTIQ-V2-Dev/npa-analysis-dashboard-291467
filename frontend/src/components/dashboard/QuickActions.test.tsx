import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '@/test/test-utils';
import { QuickActions } from './QuickActions';
import { mockQuickActionsFixture } from '@/test/fixtures/dashboardData';

describe('QuickActions', () => {
    it('displays quick actions correctly when data is provided', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        // Check if action titles are displayed
        expect(screen.getByText('Pending Actions')).toBeInTheDocument();
        expect(screen.getByText('High Value NPAs')).toBeInTheDocument();

        // Check if descriptions are displayed
        expect(screen.getByText('Recovery actions requiring immediate attention')).toBeInTheDocument();
        expect(screen.getByText('Accounts with outstanding > ₹50 Lakhs')).toBeInTheDocument();

        // Check if counts are displayed
        expect(screen.getByText('23')).toBeInTheDocument();
        expect(screen.getByText('87')).toBeInTheDocument();

        // Check if badge is displayed
        expect(screen.getByText('Urgent')).toBeInTheDocument();
    });

    it('shows loading skeletons when loading is true', () => {
        render(<QuickActions loading={true} />);

        // Should show skeleton loading state
        const skeletonElements = document.querySelectorAll('[class*="animate-pulse"]');
        expect(skeletonElements.length).toBeGreaterThan(0);
    });

    it('displays empty state when no actions are provided', () => {
        render(<QuickActions actions={[]} />);

        expect(screen.getByText('No quick actions available')).toBeInTheDocument();
    });

    it('renders correct number of action cards', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        // Should have 2 action cards based on fixture data
        const actionCards = document.querySelectorAll('[class*="cursor-pointer"]');
        expect(actionCards.length).toBe(2);
    });

    it('displays action counts as badges when provided', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        // Check for count badges
        expect(screen.getByText('23')).toBeInTheDocument();
        expect(screen.getByText('87')).toBeInTheDocument();
    });

    it('displays custom badges when provided', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        // Check for custom badge
        expect(screen.getByText('Urgent')).toBeInTheDocument();
    });

    it('has proper link structure for navigation', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        // Check if "Go" buttons are links to correct hrefs
        const goButtons = screen.getAllByText('Go');
        expect(goButtons.length).toBe(2);

        // Check if the links have correct href attributes
        const links = document.querySelectorAll('a[href="/recovery"]');
        expect(links.length).toBe(1);

        const portfolioLinks = document.querySelectorAll('a[href="/portfolio?filter=high-value"]');
        expect(portfolioLinks.length).toBe(1);
    });

    it('displays "View All Actions" link', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        const viewAllLink = screen.getByText('View All Actions');
        expect(viewAllLink).toBeInTheDocument();
        expect(viewAllLink.closest('a')).toHaveAttribute('href', '/actions');
    });

    it('renders icons correctly', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        // Check if icons are rendered (by looking for svg elements)
        const icons = document.querySelectorAll('svg');
        expect(icons.length).toBeGreaterThan(2); // Should have icons for each action plus chevron icons
    });

    it('has proper responsive grid layout', () => {
        render(<QuickActions actions={mockQuickActionsFixture} />);

        // Check if the grid container has proper CSS classes
        const gridContainer = document.querySelector('[class*="grid-cols-1"]');
        expect(gridContainer).toBeInTheDocument();
    });

    it('handles actions without count or badge gracefully', () => {
        const actionsWithoutExtras = [
            {
                id: '3',
                title: 'Simple Action',
                description: 'Basic action without count or badge',
                icon: 'FileText',
                href: '/simple'
            }
        ];

        render(<QuickActions actions={actionsWithoutExtras} />);

        expect(screen.getByText('Simple Action')).toBeInTheDocument();
        expect(screen.getByText('Basic action without count or badge')).toBeInTheDocument();
    });

    it('handles different icon names correctly', () => {
        const actionsWithDifferentIcons = [
            {
                id: '1',
                title: 'Test Clock',
                description: 'Test description',
                icon: 'Clock',
                href: '/test'
            },
            {
                id: '2',
                title: 'Test Alert',
                description: 'Test description',
                icon: 'AlertTriangle',
                href: '/test'
            },
            {
                id: '3',
                title: 'Test Unknown',
                description: 'Test description',
                icon: 'UnknownIcon',
                href: '/test'
            }
        ];

        render(<QuickActions actions={actionsWithDifferentIcons} />);

        // Should render without errors even with unknown icon name
        expect(screen.getByText('Test Clock')).toBeInTheDocument();
        expect(screen.getByText('Test Alert')).toBeInTheDocument();
        expect(screen.getByText('Test Unknown')).toBeInTheDocument();
    });
});
