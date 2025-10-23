import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Clock, AlertTriangle, Handshake, FileText, Zap, ChevronRight, LucideIcon } from 'lucide-react';
import type { QuickAction } from '@/types/dashboard';
import { Link } from 'react-router-dom';

interface QuickActionsProps {
    actions?: QuickAction[];
    loading?: boolean;
    className?: string;
}

export const QuickActions = ({ actions = [], loading, className }: QuickActionsProps) => {
    // Icon mapping for quick actions
    const getIcon = (iconName: string): LucideIcon => {
        switch (iconName.toLowerCase()) {
            case 'clock':
                return Clock;
            case 'alerttriangle':
                return AlertTriangle;
            case 'handshake':
                return Handshake;
            case 'filetext':
                return FileText;
            default:
                return Zap;
        }
    };

    if (loading) {
        return (
            <Card className={className}>
                <CardHeader>
                    <div className='flex items-center justify-between'>
                        <div>
                            <Skeleton className='h-6 w-32 mb-2' />
                            <Skeleton className='h-4 w-48' />
                        </div>
                        <Skeleton className='h-4 w-4 rounded' />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div
                                key={i}
                                className='p-4 rounded-lg border'
                            >
                                <div className='flex items-start justify-between mb-3'>
                                    <div className='flex items-center gap-3'>
                                        <Skeleton className='h-10 w-10 rounded' />
                                        <div>
                                            <Skeleton className='h-4 w-24 mb-1' />
                                            <Skeleton className='h-3 w-32' />
                                        </div>
                                    </div>
                                    <Skeleton className='h-4 w-4 rounded' />
                                </div>
                                <div className='flex items-center justify-between'>
                                    <Skeleton className='h-6 w-16 rounded-full' />
                                    <Skeleton className='h-8 w-20 rounded' />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!actions.length) {
        return (
            <Card className={className}>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'>
                        <Zap className='h-5 w-5 text-blue-600' />
                        Quick Actions
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className='text-center py-8'>
                        <Zap className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
                        <p className='text-muted-foreground'>No quick actions available</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className={className}>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <div>
                        <CardTitle className='flex items-center gap-2'>
                            <Zap className='h-5 w-5 text-blue-600' />
                            Quick Actions
                        </CardTitle>
                        <p className='text-sm text-muted-foreground mt-1'>Common tasks and shortcuts</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    {actions.map(action => {
                        const IconComponent = getIcon(action.icon);

                        return (
                            <Card
                                key={action.id}
                                className='p-4 hover:shadow-md transition-shadow cursor-pointer border-border/50'
                            >
                                <div className='flex items-start justify-between mb-3'>
                                    <div className='flex items-center gap-3'>
                                        <div className='p-2 rounded-lg bg-primary/10'>
                                            <IconComponent className='h-6 w-6 text-primary' />
                                        </div>
                                        <div>
                                            <h3 className='font-medium text-sm'>{action.title}</h3>
                                            <p className='text-xs text-muted-foreground leading-relaxed'>
                                                {action.description}
                                            </p>
                                        </div>
                                    </div>
                                    <ChevronRight className='h-4 w-4 text-muted-foreground flex-shrink-0' />
                                </div>

                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center gap-2'>
                                        {action.count !== undefined && (
                                            <Badge
                                                variant='secondary'
                                                className='text-xs'
                                            >
                                                {action.count.toLocaleString('en-IN')}
                                            </Badge>
                                        )}
                                        {action.badge && (
                                            <Badge
                                                variant={action.badge.variant}
                                                className='text-xs'
                                            >
                                                {action.badge.text}
                                            </Badge>
                                        )}
                                    </div>

                                    <Button
                                        size='sm'
                                        variant='ghost'
                                        className='h-8 px-3 text-xs'
                                        asChild
                                    >
                                        <Link to={action.href}>
                                            Go
                                            <ChevronRight className='h-3 w-3 ml-1' />
                                        </Link>
                                    </Button>
                                </div>
                            </Card>
                        );
                    })}
                </div>

                {/* Show All Actions Link */}
                <div className='mt-6 text-center'>
                    <Button
                        variant='outline'
                        size='sm'
                        asChild
                    >
                        <Link to='/actions'>
                            View All Actions
                            <ChevronRight className='h-4 w-4 ml-1' />
                        </Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};
