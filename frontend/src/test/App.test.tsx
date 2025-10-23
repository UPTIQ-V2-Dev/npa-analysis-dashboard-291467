import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { App } from '../App';

describe('App', () => {
    it('should render without crashing', async () => {
        render(<App />);

        // The app should render the layout and eventually show the dashboard
        // Since it redirects to dashboard, we should see navigation elements
        expect(await screen.findByText('Dashboard')).toBeInTheDocument();
    });
});
