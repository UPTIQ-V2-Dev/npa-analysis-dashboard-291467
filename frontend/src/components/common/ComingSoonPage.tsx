import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Construction, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ComingSoonPageProps {
    title: string;
    description?: string;
    backToUrl?: string;
    backToLabel?: string;
}

export const ComingSoonPage = ({
    title,
    description,
    backToUrl = '/dashboard',
    backToLabel = 'Back to Dashboard'
}: ComingSoonPageProps) => {
    return (
        <div className='container mx-auto p-6 max-w-2xl'>
            <Card className='p-8 text-center'>
                <CardContent className='pt-6'>
                    <div className='flex flex-col items-center gap-4'>
                        <div className='p-4 rounded-full bg-primary/10'>
                            <Construction className='h-12 w-12 text-primary' />
                        </div>

                        <div>
                            <h1 className='text-2xl font-bold mb-2'>{title}</h1>
                            <p className='text-muted-foreground'>
                                {description ||
                                    `The ${title.toLowerCase()} feature is currently under development and will be available soon.`}
                            </p>
                        </div>

                        <div className='mt-6'>
                            <Button asChild>
                                <Link to={backToUrl}>
                                    <ArrowLeft className='h-4 w-4 mr-2' />
                                    {backToLabel}
                                </Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
