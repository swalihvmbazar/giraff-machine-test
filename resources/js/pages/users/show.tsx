import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, User } from '@/types';
import { Head, Link } from '@inertiajs/react';
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Users',
        href: '/users',
    },
];

const Show = ({ user }: { user: User }) => {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Details" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className='flex justify-between items-center'>
                    <h1 className="text-2xl font-bold mb-4">User Details</h1>
                    <div className='flex'>
                        <Button asChild>
                            <Link href={`/users/${user.id}/edit`}>Edit User</Link>
                        </Button>

                        <Button variant="destructive" className="ml-2" asChild>
                            <Link href={`/users/${user.id}`} method="delete" as="button">Delete User</Link>
                        </Button>

                    </div>
                </div>
                <div className="bg-white dark:bg-neutral-800 p-6 rounded-lg shadow-md flex gap-6">
                    <img
                        src={String(user.avatar) || ''}
                        alt={user.username}
                        className="h-24 w-24 rounded-full object-cover border-4 border-gray-100 dark:border-neutral-700 shadow-sm flex-shrink-0"
                    />

                    <div className="flex-1 space-y-3">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                                {user.fullname}
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">
                                @{user.username}
                            </p>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                    Email
                                </span>
                                <span className="text-gray-900 dark:text-white">
                                    {user.email}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                    ID
                                </span>
                                <span className="text-sm text-gray-600 dark:text-gray-300 font-mono">
                                    {user?.id}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

export default Show;
