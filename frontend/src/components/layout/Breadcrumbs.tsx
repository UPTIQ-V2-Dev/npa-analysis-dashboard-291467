import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from '@/components/ui/breadcrumb';
import { useLocation } from 'react-router-dom';
import { Fragment } from 'react';

interface BreadcrumbConfig {
    [key: string]: string;
}

const breadcrumbConfig: BreadcrumbConfig = {
    '/dashboard': 'Dashboard',
    '/portfolio': 'Portfolio',
    '/analytics': 'Analytics',
    '/account': 'Account Details',
    '/recovery': 'Recovery',
    '/settings': 'Settings',
    '/profile': 'Profile',
    '/help': 'Help & Support',
    '/notifications': 'Notifications'
};

export const Breadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter(x => x);

    // Don't show breadcrumbs on the root path
    if (pathnames.length === 0) {
        return null;
    }

    const breadcrumbItems = pathnames.map((pathname, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        // Check if it's a dynamic route (e.g., /account/123)
        let label = breadcrumbConfig[routeTo];

        // Handle dynamic routes
        if (!label) {
            // Check if parent route exists in config
            const parentRoute = `/${pathnames.slice(0, index).join('/')}`;
            if (breadcrumbConfig[parentRoute]) {
                // This might be an ID or dynamic segment
                label = pathname.toUpperCase(); // Show ID/slug as uppercase
            } else {
                // Fallback to formatted pathname
                label = pathname.charAt(0).toUpperCase() + pathname.slice(1).replace(/-/g, ' ');
            }
        }

        return {
            label,
            href: routeTo,
            isLast
        };
    });

    return (
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink href='/'>Home</BreadcrumbLink>
                </BreadcrumbItem>

                {breadcrumbItems.map((item, index) => (
                    <Fragment key={item.href}>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            {item.isLast ? (
                                <BreadcrumbPage>{item.label}</BreadcrumbPage>
                            ) : (
                                <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                            )}
                        </BreadcrumbItem>
                    </Fragment>
                ))}
            </BreadcrumbList>
        </Breadcrumb>
    );
};
