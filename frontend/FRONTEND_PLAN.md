# NPA Analysis Dashboard - Implementation Plan

## Project Overview

A Non Performing Assets (NPA) analysis dashboard built with React 19, Vite, shadcn/ui, and Tailwind v4. The application provides comprehensive analytics, reporting, and management tools for banking NPAs.

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **UI Library**: shadcn/ui components
- **Styling**: Tailwind CSS v4
- **State Management**: TanStack Query + React Hook Form
- **Charts**: Recharts
- **Testing**: Vitest + React Testing Library
- **HTTP Client**: Axios

## Page-by-Page Implementation Plan

### 1. Dashboard Overview Page (`/dashboard`)

**Purpose**: Main landing page with high-level NPA metrics and trends

**Components to Create**:

- `pages/Dashboard.tsx` - Main dashboard container
- `components/dashboard/MetricsCards.tsx` - KPI cards (Total NPAs, Recovery Rate, etc.)
- `components/dashboard/NPATrendChart.tsx` - Time-series chart for NPA trends
- `components/dashboard/CategoryBreakdown.tsx` - Pie/donut chart for NPA categories
- `components/dashboard/RecentAlerts.tsx` - Recent NPA alerts/notifications
- `components/dashboard/QuickActions.tsx` - Quick action buttons

**Types**:

- `types/dashboard.ts` - Dashboard metrics, chart data interfaces

**API Endpoints**:

- `GET /api/dashboard/metrics` - Overall NPA metrics
- `GET /api/dashboard/trends` - Historical trend data
- `GET /api/dashboard/alerts` - Recent alerts

**Utils**:

- `utils/formatters.ts` - Currency, percentage formatters
- `utils/chartHelpers.ts` - Chart data transformation utilities

### 2. NPA Portfolio Page (`/portfolio`)

**Purpose**: Detailed view of all NPA accounts with filters and search

**Components to Create**:

- `pages/Portfolio.tsx` - Main portfolio container
- `components/portfolio/PortfolioTable.tsx` - Data table with sorting/filtering
- `components/portfolio/PortfolioFilters.tsx` - Advanced filter panel
- `components/portfolio/PortfolioStats.tsx` - Portfolio summary statistics
- `components/portfolio/ExportActions.tsx` - Export functionality
- `components/common/DataTable.tsx` - Reusable data table component
- `components/common/SearchInput.tsx` - Search component

**Types**:

- `types/portfolio.ts` - NPA account, filter, pagination interfaces

**API Endpoints**:

- `GET /api/portfolio/accounts` - Paginated NPA accounts with filters
- `GET /api/portfolio/export` - Export portfolio data
- `GET /api/portfolio/stats` - Portfolio statistics

**Utils**:

- `utils/filtering.ts` - Client-side filtering logic
- `utils/export.ts` - CSV/Excel export utilities

### 3. Analytics & Reports Page (`/analytics`)

**Purpose**: Advanced analytics with custom date ranges and detailed charts

**Components to Create**:

- `pages/Analytics.tsx` - Main analytics container
- `components/analytics/DateRangePicker.tsx` - Custom date range selector
- `components/analytics/AnalyticsCharts.tsx` - Various chart types
- `components/analytics/ComparisonView.tsx` - Period-over-period comparison
- `components/analytics/DrillDownModal.tsx` - Detailed breakdown modal
- `components/analytics/ReportGenerator.tsx` - Custom report builder

**Types**:

- `types/analytics.ts` - Chart data, report configuration interfaces

**API Endpoints**:

- `GET /api/analytics/data` - Analytics data with date filters
- `GET /api/analytics/comparison` - Comparison data
- `POST /api/reports/generate` - Generate custom reports

### 4. Account Details Page (`/account/:id`)

**Purpose**: Individual NPA account detailed view and management

**Components to Create**:

- `pages/AccountDetails.tsx` - Account detail container
- `components/account/AccountHeader.tsx` - Account summary header
- `components/account/AccountTimeline.tsx` - Account activity timeline
- `components/account/RecoveryActions.tsx` - Recovery action forms
- `components/account/DocumentUpload.tsx` - Document management
- `components/account/PaymentHistory.tsx` - Payment history table
- `components/account/ContactInfo.tsx` - Borrower contact details

**Types**:

- `types/account.ts` - Account details, timeline, recovery action interfaces

**API Endpoints**:

- `GET /api/accounts/:id` - Account details
- `GET /api/accounts/:id/timeline` - Account activity timeline
- `POST /api/accounts/:id/actions` - Submit recovery actions
- `POST /api/accounts/:id/documents` - Upload documents

### 5. Recovery Management Page (`/recovery`)

**Purpose**: Manage recovery processes and track recovery performance

**Components to Create**:

- `pages/Recovery.tsx` - Recovery management container
- `components/recovery/RecoveryPipeline.tsx` - Recovery pipeline stages
- `components/recovery/RecoveryTable.tsx` - Active recovery cases table
- `components/recovery/PerformanceMetrics.tsx` - Recovery performance charts
- `components/recovery/ActionTracker.tsx` - Track recovery actions

**Types**:

- `types/recovery.ts` - Recovery case, pipeline stage interfaces

**API Endpoints**:

- `GET /api/recovery/cases` - Active recovery cases
- `GET /api/recovery/performance` - Recovery performance metrics
- `PUT /api/recovery/cases/:id` - Update recovery case

### 6. Settings Page (`/settings`)

**Purpose**: Application configuration and user preferences

**Components to Create**:

- `pages/Settings.tsx` - Settings container with tabs
- `components/settings/UserProfile.tsx` - User profile management
- `components/settings/NotificationSettings.tsx` - Notification preferences
- `components/settings/SystemSettings.tsx` - System configuration
- `components/settings/AlertRules.tsx` - Configure NPA alert rules

**Types**:

- `types/settings.ts` - User settings, alert rule interfaces

**API Endpoints**:

- `GET /api/settings/user` - User settings
- `PUT /api/settings/user` - Update user settings
- `GET /api/settings/alerts` - Alert rules
- `POST /api/settings/alerts` - Create/update alert rules

## Common Components & Layout

### Layout Components

- `components/layout/AppLayout.tsx` - Main application layout
- `components/layout/Sidebar.tsx` - Navigation sidebar (already exists)
- `components/layout/Header.tsx` - Top navigation header
- `components/layout/Breadcrumbs.tsx` - Breadcrumb navigation

### Shared Components

- `components/common/LoadingSpinner.tsx` - Loading states
- `components/common/ErrorBoundary.tsx` - Error handling
- `components/common/ConfirmDialog.tsx` - Confirmation modals
- `components/common/StatusBadge.tsx` - Status indicators
- `components/common/CurrencyInput.tsx` - Currency input field

### Hooks

- `hooks/useNPAData.ts` - NPA data fetching hooks
- `hooks/useFilters.ts` - Filter state management
- `hooks/useExport.ts` - Export functionality
- `hooks/useAuth.ts` - Authentication state (enhance existing)

### Services

- `services/npaApi.ts` - NPA-specific API calls
- `services/analytics.ts` - Analytics API calls
- `services/export.ts` - Export service
- `services/notifications.ts` - Notification service

### Utils

- `utils/constants.ts` - NPA-specific constants (enhance existing)
- `utils/validation.ts` - Form validation schemas
- `utils/dateUtils.ts` - Date manipulation utilities
- `utils/npaCalculations.ts` - NPA-specific calculations

### Types

- `types/npa.ts` - Core NPA entity types
- `types/api.ts` - API response types (enhance existing)
- `types/forms.ts` - Form input types

## Routing Structure

```
/dashboard - Dashboard Overview
/portfolio - NPA Portfolio
/analytics - Analytics & Reports
/account/:id - Account Details
/recovery - Recovery Management
/settings - Settings
```

## Testing Strategy

### Testing Framework Setup

- **Unit/Component Tests**: Vitest + React Testing Library
- **API Mocking**: MSW (Mock Service Worker)
- **Test Organization**: Co-located test files with `.test.tsx` suffix
- **Coverage**: Minimum 80% code coverage target

### Test File Organization

```
src/
├── components/
│   ├── dashboard/
│   │   ├── MetricsCards.tsx
│   │   └── MetricsCards.test.tsx
├── pages/
│   ├── Dashboard.tsx
│   └── Dashboard.test.tsx
├── hooks/
│   ├── useNPAData.ts
│   └── useNPAData.test.ts
├── utils/
│   ├── npaCalculations.ts
│   └── npaCalculations.test.ts
├── test/
│   ├── setup.ts (already exists)
│   ├── test-utils.tsx
│   ├── mocks/
│   │   ├── handlers.ts
│   │   ├── npaData.ts
│   │   └── server.ts
│   └── fixtures/
│       ├── npaAccounts.ts
│       └── dashboardData.ts
```

### Testing Utilities

- **`src/test/test-utils.tsx`**: Custom render function with providers
- **`src/test/mocks/handlers.ts`**: MSW request handlers
- **`src/test/fixtures/`**: Mock data for consistent testing

### Key Test Cases by Feature

#### Page Tests

- **Dashboard**: Loading states, metrics display, chart rendering, responsive design
- **Portfolio**: Table rendering, filtering, sorting, pagination, search functionality
- **Analytics**: Date range selection, chart interactions, report generation
- **Account Details**: Data loading, form submissions, document uploads
- **Recovery**: Pipeline stage updates, action tracking, performance metrics

#### Component Tests

- **MetricsCards**: Data formatting, loading states, error states
- **DataTable**: Sorting, filtering, pagination, row selection
- **Charts**: Data visualization, tooltips, responsive behavior
- **Forms**: Validation, submission, error handling
- **Modals**: Open/close behavior, form interactions, confirmation flows

#### Hook Tests

- **useNPAData**: Data fetching, caching, error handling, refetch behavior
- **useFilters**: Filter state management, URL synchronization
- **useExport**: Export functionality, progress tracking, error handling

#### Service Tests

- **API Services**: Request/response handling, error scenarios, data transformation
- **Utils**: Calculation accuracy, date manipulation, formatting functions

#### Integration Tests

- **User Workflows**: Complete user journeys (e.g., filtering portfolio → viewing account details)
- **Error Scenarios**: Network failures, invalid data, permission errors
- **State Management**: Data consistency across components, cache invalidation

### Test Data Strategy

- **Mock Data**: Use MSW for API mocking with realistic NPA data
- **Fixtures**: Consistent test data across test files
- **Factories**: Helper functions to generate test data with variations

### Test Patterns

#### Component Test Example

```typescript
// MetricsCards.test.tsx
describe('MetricsCards', () => {
  it('displays NPA metrics correctly', () => {
    render(<MetricsCards data={mockMetrics} />);
    expect(screen.getByText('Total NPAs')).toBeInTheDocument();
    expect(screen.getByText('₹1,25,000')).toBeInTheDocument();
  });

  it('handles loading state', () => {
    render(<MetricsCards data={null} loading={true} />);
    expect(screen.getByTestId('metrics-skeleton')).toBeInTheDocument();
  });
});
```

#### Hook Test Example

```typescript
// useNPAData.test.ts
describe('useNPAData', () => {
    it('fetches and caches NPA data', async () => {
        const { result } = renderHook(() => useNPAData());
        await waitFor(() => {
            expect(result.current.data).toBeDefined();
            expect(result.current.isLoading).toBe(false);
        });
    });
});
```

#### Service Test Example

```typescript
// npaApi.test.ts
describe('NPAApi', () => {
    it('fetches portfolio data with filters', async () => {
        const filters = { category: 'substandard', dateRange: '2024' };
        const data = await fetchPortfolioData(filters);
        expect(data.accounts).toHaveLength(10);
        expect(data.totalCount).toBe(100);
    });
});
```

## Implementation Phases

### Phase 1: Foundation (Week 1)

- Setup routing with React Router
- Implement base layout components
- Create common utility functions
- Setup testing infrastructure with MSW

### Phase 2: Core Dashboard (Week 2)

- Dashboard overview page
- Basic NPA metrics display
- Essential charts and visualizations

### Phase 3: Portfolio Management (Week 3)

- Portfolio listing page
- Advanced filtering and search
- Export functionality

### Phase 4: Analytics & Reporting (Week 4)

- Analytics page with advanced charts
- Custom date range analysis
- Report generation features

### Phase 5: Account Management (Week 5)

- Individual account details
- Recovery action management
- Document handling

### Phase 6: Final Features (Week 6)

- Recovery management dashboard
- Settings and configuration
- Performance optimization
- Final testing and bug fixes

## Success Criteria

- All pages render correctly with proper loading states
- Data filtering and search work efficiently
- Charts display accurate NPA analytics
- Export functionality works for all data views
- Responsive design works on desktop and mobile
- Test coverage above 80%
- No accessibility violations
- Performance meets Core Web Vitals standards
