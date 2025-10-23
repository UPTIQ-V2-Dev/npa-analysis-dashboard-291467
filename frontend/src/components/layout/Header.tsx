import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, Search, Moon, Sun, User, Settings, LogOut, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useTheme } from 'next-themes';
import { Link } from 'react-router-dom';

export const Header = () => {
    const { theme, setTheme } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');

    // Mock user data - replace with real auth data
    const user = {
        name: 'John Doe',
        email: 'john.doe@bank.com',
        avatar: '',
        role: 'NPA Manager'
    };

    // Mock notification count
    const notificationCount = 5;

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle search functionality
        console.log('Searching for:', searchQuery);
    };

    return (
        <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'>
            <div className='container flex h-16 items-center justify-between px-6'>
                {/* Search */}
                <div className='flex items-center gap-4 flex-1 max-w-md'>
                    <form
                        onSubmit={handleSearch}
                        className='relative w-full'
                    >
                        <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4' />
                        <Input
                            placeholder='Search accounts, customers, or actions...'
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className='pl-10 pr-4'
                        />
                    </form>
                </div>

                {/* Right side actions */}
                <div className='flex items-center gap-2'>
                    {/* Theme Toggle */}
                    <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                    >
                        <Sun className='h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
                        <Moon className='absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
                        <span className='sr-only'>Toggle theme</span>
                    </Button>

                    {/* Notifications */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant='ghost'
                                size='sm'
                                className='relative'
                            >
                                <Bell className='h-4 w-4' />
                                {notificationCount > 0 && (
                                    <Badge
                                        variant='destructive'
                                        className='absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs'
                                    >
                                        {notificationCount > 9 ? '9+' : notificationCount}
                                    </Badge>
                                )}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align='end'
                            className='w-80'
                        >
                            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <div className='max-h-64 overflow-auto'>
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <DropdownMenuItem
                                        key={i}
                                        className='flex flex-col items-start p-4 cursor-pointer'
                                    >
                                        <div className='flex items-start gap-3 w-full'>
                                            <div className='p-1 rounded-full bg-red-100 text-red-600'>
                                                <Bell className='h-3 w-3' />
                                            </div>
                                            <div className='flex-1 min-w-0'>
                                                <p className='text-sm font-medium'>High Value Account Alert</p>
                                                <p className='text-xs text-muted-foreground'>
                                                    Account NPA00{i + 1} requires immediate attention
                                                </p>
                                                <p className='text-xs text-muted-foreground'>2 hours ago</p>
                                            </div>
                                        </div>
                                    </DropdownMenuItem>
                                ))}
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link
                                    to='/notifications'
                                    className='w-full text-center'
                                >
                                    View all notifications
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* User Menu */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant='ghost'
                                size='sm'
                                className='h-8 w-8 rounded-full p-0'
                            >
                                <Avatar className='h-8 w-8'>
                                    <AvatarImage
                                        src={user.avatar}
                                        alt={user.name}
                                    />
                                    <AvatarFallback>
                                        {user.name
                                            .split(' ')
                                            .map(n => n[0])
                                            .join('')
                                            .toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align='end'
                            className='w-56'
                        >
                            <DropdownMenuLabel>
                                <div className='flex flex-col space-y-1'>
                                    <p className='text-sm font-medium leading-none'>{user.name}</p>
                                    <p className='text-xs leading-none text-muted-foreground'>{user.email}</p>
                                    <p className='text-xs leading-none text-muted-foreground'>{user.role}</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link to='/profile'>
                                    <User className='mr-2 h-4 w-4' />
                                    Profile
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link to='/settings'>
                                    <Settings className='mr-2 h-4 w-4' />
                                    Settings
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Mail className='mr-2 h-4 w-4' />
                                Contact Support
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className='text-red-600'>
                                <LogOut className='mr-2 h-4 w-4' />
                                Sign out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
};
