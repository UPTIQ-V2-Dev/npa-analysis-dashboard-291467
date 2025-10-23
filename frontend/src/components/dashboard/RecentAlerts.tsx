import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bell, AlertTriangle, DollarSign, Clock, Handshake, Eye, EyeOff, X, ChevronRight } from 'lucide-react';
import type { RecentAlert } from '@/types/dashboard';
import { formatCurrency, formatTimeAgo } from '@/utils/formatters';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface RecentAlertsProps {
    alerts?: RecentAlert[];
    loading?: boolean;
    onMarkAsRead?: (alertId: string) => void;
    onDismiss?: (alertId: string) => void;
    className?: string;
}

export const RecentAlerts = ({ alerts = [], loading, onMarkAsRead, onDismiss, className }: RecentAlertsProps) => {
    const [localAlerts, setLocalAlerts] = useState<RecentAlert[]>([]);

    // Update local state when props change
    useEffect(() => {
        setLocalAlerts(alerts);
    }, [alerts]);

    const handleMarkAsRead = (alertId: string) => {
        setLocalAlerts(prev => prev.map(alert => (alert.id === alertId ? { ...alert, isRead: true } : alert)));
        onMarkAsRead?.(alertId);
    };

    const handleDismiss = (alertId: string) => {
        setLocalAlerts(prev => prev.filter(alert => alert.id !== alertId));
        onDismiss?.(alertId);
    };

    const getAlertIcon = (type: RecentAlert['type']) => {
        switch (type) {
            case 'overdue_action':
                return Clock;
            case 'high_value_account':
                return DollarSign;
            case 'escalation_required':
                return AlertTriangle;
            case 'recovery_opportunity':
                return Handshake;
            default:
                return Bell;
        }
    };

    const getSeverityColor = (severity: RecentAlert['severity']) => {
        switch (severity) {
            case 'critical':
                return 'destructive';
            case 'high':
                return 'destructive';
            case 'medium':
                return 'default';
            case 'low':
                return 'secondary';
            default:
                return 'secondary';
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
                    <div className='space-y-4'>
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div
                                key={i}
                                className='flex items-start gap-3 p-3 rounded-lg border'
                            >
                                <Skeleton className='h-4 w-4 rounded mt-1' />
                                <div className='flex-1 space-y-2'>
                                    <div className='flex items-center justify-between'>
                                        <Skeleton className='h-4 w-32' />
                                        <Skeleton className='h-5 w-16 rounded-full' />
                                    </div>
                                    <Skeleton className='h-4 w-full' />
                                    <div className='flex items-center justify-between'>
                                        <Skeleton className='h-3 w-24' />
                                        <div className='flex gap-2'>
                                            <Skeleton className='h-6 w-6 rounded' />
                                            <Skeleton className='h-6 w-6 rounded' />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    const unreadCount = localAlerts.filter(alert => !alert.isRead).length;

    return (
        <Card className={className}>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <div>
                        <CardTitle className='flex items-center gap-2'>
                            <Bell className='h-5 w-5 text-blue-600' />
                            Recent Alerts
                            {unreadCount > 0 && (
                                <Badge
                                    variant='destructive'
                                    className='ml-2'
                                >
                                    {unreadCount}
                                </Badge>
                            )}
                        </CardTitle>
                        <p className='text-sm text-muted-foreground mt-1'>Important notifications and action items</p>
                    </div>
                    <Button
                        variant='ghost'
                        size='sm'
                        asChild
                    >
                        <Link to='/alerts'>
                            View All
                            <ChevronRight className='h-4 w-4 ml-1' />
                        </Link>
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                {localAlerts.length === 0 ? (
                    <div className='text-center py-8'>
                        <Bell className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
                        <p className='text-muted-foreground'>No recent alerts</p>
                    </div>
                ) : (
                    <ScrollArea className='h-96'>
                        <div className='space-y-3'>
                            {localAlerts.map(alert => {
                                const IconComponent = getAlertIcon(alert.type);
                                const severityVariant = getSeverityColor(alert.severity);

                                return (
                                    <div
                                        key={alert.id}
                                        className={cn(
                                            'flex items-start gap-3 p-3 rounded-lg border transition-colors',
                                            alert.isRead ? 'bg-muted/20' : 'bg-background border-primary/20',
                                            'hover:bg-muted/30'
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                'p-1 rounded-full mt-1',
                                                alert.severity === 'critical' && 'bg-red-100 text-red-600',
                                                alert.severity === 'high' && 'bg-orange-100 text-orange-600',
                                                alert.severity === 'medium' && 'bg-yellow-100 text-yellow-600',
                                                alert.severity === 'low' && 'bg-blue-100 text-blue-600'
                                            )}
                                        >
                                            <IconComponent className='h-4 w-4' />
                                        </div>

                                        <div className='flex-1 min-w-0'>
                                            <div className='flex items-center justify-between mb-1'>
                                                <h4
                                                    className={cn(
                                                        'text-sm font-medium',
                                                        !alert.isRead && 'font-semibold'
                                                    )}
                                                >
                                                    {alert.title}
                                                </h4>
                                                <Badge
                                                    variant={severityVariant}
                                                    className='text-xs'
                                                >
                                                    {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                                                </Badge>
                                            </div>

                                            <p className='text-sm text-muted-foreground mb-2'>{alert.message}</p>

                                            {(alert.accountNumber || alert.amount) && (
                                                <div className='flex items-center gap-4 text-xs text-muted-foreground mb-2'>
                                                    {alert.accountNumber && <span>Account: {alert.accountNumber}</span>}
                                                    {alert.amount && (
                                                        <span>
                                                            Amount: {formatCurrency(alert.amount, { shortForm: true })}
                                                        </span>
                                                    )}
                                                </div>
                                            )}

                                            <div className='flex items-center justify-between'>
                                                <span className='text-xs text-muted-foreground'>
                                                    {formatTimeAgo(alert.createdAt)}
                                                </span>

                                                <div className='flex items-center gap-1'>
                                                    {alert.accountId && (
                                                        <Button
                                                            variant='ghost'
                                                            size='sm'
                                                            className='h-6 px-2'
                                                            asChild
                                                        >
                                                            <Link to={`/account/${alert.accountId}`}>
                                                                <ChevronRight className='h-3 w-3' />
                                                            </Link>
                                                        </Button>
                                                    )}

                                                    <Button
                                                        variant='ghost'
                                                        size='sm'
                                                        className='h-6 w-6 p-0'
                                                        onClick={() => handleMarkAsRead(alert.id)}
                                                    >
                                                        {alert.isRead ? (
                                                            <EyeOff className='h-3 w-3' />
                                                        ) : (
                                                            <Eye className='h-3 w-3' />
                                                        )}
                                                    </Button>

                                                    <Button
                                                        variant='ghost'
                                                        size='sm'
                                                        className='h-6 w-6 p-0 text-destructive hover:text-destructive'
                                                        onClick={() => handleDismiss(alert.id)}
                                                    >
                                                        <X className='h-3 w-3' />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollArea>
                )}
            </CardContent>
        </Card>
    );
};
