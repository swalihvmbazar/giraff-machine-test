import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, PaginatedData, User } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Users',
        href: '/dashboard/users',
    }
];

const Index = ({ users }: {
    users: PaginatedData<User>;
}) => {

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to trash this user?')) {
            router.delete(`/users/${id}`);
        }
    }


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Users" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className='flex justify-between items-center'>
                    <h1 className="text-2xl font-bold">Users</h1>
                    <div className='flex gap-3'>
                        <Button size="sm" asChild>
                            <Link href="/users/create" className="mt-2 inline-block text-sm text-blue-600 hover:underline">Create New User</Link>
                        </Button>
                        <Button size="sm" asChild variant="destructive">
                            <Link href="/trashed-users" className="mt-2 inline-block text-sm text-blue-600 hover:underline">View Trashed Users</Link>
                        </Button>
                    </div>
                </div>
                <div className="overflow-hidden rounded-lg border border-sidebar-border/70 dark:border-sidebar-border">
                    <table className="w-full table-auto border-collapse">
                        <thead className="bg-neutral-100 dark:bg-neutral-800">
                            <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300">ID</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300">Photo</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300">Full Name</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300">User Name</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300">Email</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-neutral-700 dark:text-neutral-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users?.data?.map((user) => (
                                <tr key={user.id} className="border-t border-sidebar-border/70 dark:border-sidebar-border">
                                    <td className="px-6 py-4 text-sm text-neutral-900 dark:text-neutral-100">{user.id}</td>
                                    <td className="px-6 py-4">
                                        <img src={String(user.avatar) || ''} alt={user.username} className="h-10 w-10 rounded-full object-cover" />

                                    </td>
                                    <td className="px-6 py-4 text-sm text-neutral-900 dark:text-neutral-100">{user.fullname}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-900 dark:text-neutral-100">{user.username}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-900 dark:text-neutral-100">{user.email}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-900 dark:text-neutral-100">
                                        {user?.type == 'user' && (
                                            <>
                                                <Link href={`/users/${user.id}`} className="text-green-600 hover:underline mr-4">View</Link>
                                                <Link href={`/users/${user.id}/edit`} className="text-blue-600 hover:underline mr-4">Edit</Link>
                                                <Button onClick={() => handleDelete(user.id)} variant="link" className="text-red-600 hover:underline">Delete</Button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            )) || (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-4 text-center text-sm text-neutral-500">
                                            No users found
                                        </td>
                                    </tr>
                                )}
                        </tbody>
                    </table>
                </div>

                {/* pagination */}
                {users && users.last_page > 1 && (
                    <Pagination>
                        <PaginationContent>
                            {users.current_page > 1 && (
                                <PaginationItem>
                                    <PaginationPrevious href={`?page=${users.current_page - 1}`} />
                                </PaginationItem>
                            )}

                            {/* First page */}
                            {users.current_page > 3 && (
                                <>
                                    <PaginationItem>
                                        <PaginationLink href="?page=1">1</PaginationLink>
                                    </PaginationItem>
                                    {users.current_page > 4 && (
                                        <PaginationItem>
                                            <PaginationEllipsis />
                                        </PaginationItem>
                                    )}
                                </>
                            )}

                            {/* Pages around current */}
                            {Array.from({ length: Math.min(5, users.last_page) }, (_, i) => {
                                const startPage = Math.max(1, Math.min(users.current_page - 2, users.last_page - 4));
                                const page = startPage + i;

                                if (page <= users.last_page) {
                                    return (
                                        <PaginationItem key={page}>
                                            <PaginationLink
                                                href={`?page=${page}`}
                                                isActive={page === users.current_page}
                                            >
                                                {page}
                                            </PaginationLink>
                                        </PaginationItem>
                                    );
                                }
                                return null;
                            })}

                            {/* Last page */}
                            {users.current_page < users.last_page - 2 && (
                                <>
                                    {users.current_page < users.last_page - 3 && (
                                        <PaginationItem>
                                            <PaginationEllipsis />
                                        </PaginationItem>
                                    )}
                                    <PaginationItem>
                                        <PaginationLink href={`?page=${users.last_page}`}>
                                            {users.last_page}
                                        </PaginationLink>
                                    </PaginationItem>
                                </>
                            )}

                            {users.current_page < users.last_page && (
                                <PaginationItem>
                                    <PaginationNext href={`?page=${users.current_page + 1}`} />
                                </PaginationItem>
                            )}
                        </PaginationContent>
                    </Pagination>
                )}

            </div>
        </AppLayout>
    );
}

export default Index;
