import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import {
    SidebarProvider,
    SidebarInset,
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarFooter,
    SidebarTrigger
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Header } from './Header';
import { Breadcrumbs } from './Breadcrumbs';
import { LayoutDashboard, Briefcase, BarChart3, RotateCcw, Settings, HelpCircle, Building2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const navigation = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
        description: 'Overview and key metrics'
    },
    {
        title: 'Portfolio',
        href: '/portfolio',
        icon: Briefcase,
        description: 'NPA account management'
    },
    {
        title: 'Analytics',
        href: '/analytics',
        icon: BarChart3,
        description: 'Reports and insights'
    },
    {
        title: 'Recovery',
        href: '/recovery',
        icon: RotateCcw,
        description: 'Recovery management'
    },
    {
        title: 'Settings',
        href: '/settings',
        icon: Settings,
        description: 'Application settings'
    }
];

export const AppLayout = () => {
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <SidebarProvider
            open={isSidebarOpen}
            onOpenChange={setIsSidebarOpen}
        >
            <div className='flex min-h-screen w-full'>
                {/* Sidebar */}
                <Sidebar
                    variant='sidebar'
                    className='border-r'
                >
                    <SidebarHeader className='border-b p-6'>
                        <div className='flex items-center gap-3'>
                            <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary'>
                                <Building2 className='h-5 w-5 text-primary-foreground' />
                            </div>
                            <div>
                                <h2 className='text-lg font-semibold'>NPA Manager</h2>
                                <p className='text-xs text-muted-foreground'>Asset Recovery Platform</p>
                            </div>
                        </div>
                    </SidebarHeader>

                    <SidebarContent>
                        <SidebarMenu className='p-4'>
                            {navigation.map(item => {
                                const isActive = location.pathname === item.href;
                                const IconComponent = item.icon;

                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            className={cn(
                                                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                                                isActive
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'hover:bg-accent hover:text-accent-foreground'
                                            )}
                                        >
                                            <Link to={item.href}>
                                                <IconComponent className='h-4 w-4' />
                                                <div className='flex flex-col'>
                                                    <span className='font-medium'>{item.title}</span>
                                                    <span className='text-xs opacity-70'>{item.description}</span>
                                                </div>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarContent>

                    <SidebarFooter className='border-t p-4'>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link
                                        to='/help'
                                        className='flex items-center gap-3'
                                    >
                                        <HelpCircle className='h-4 w-4' />
                                        <span>Help & Support</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarFooter>
                </Sidebar>

                {/* Main Content */}
                <SidebarInset className='flex flex-1 flex-col'>
                    {/* Header */}
                    <Header />

                    {/* Breadcrumbs */}
                    <div className='border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
                        <div className='container flex h-14 items-center px-6'>
                            <SidebarTrigger className='mr-4' />
                            <Separator
                                orientation='vertical'
                                className='mr-4 h-6'
                            />
                            <Breadcrumbs />
                        </div>
                    </div>

                    {/* Page Content */}
                    <main className='flex-1 overflow-auto'>
                        <Outlet />
                    </main>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
};
