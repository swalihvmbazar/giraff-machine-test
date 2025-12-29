import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { BreadcrumbItem, User } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useEffect } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Users',
        href: dashboard().url + '/users',
    },
    {
        title: 'Edit User',
        href: '#',
    }
];

const Edit = ({ user }: { user: User }) => {

    const { data, setData, patch, processing, errors, reset } = useForm({
        prefixname: user.prefixname || '',
        firstname: user.firstname || '',
        middlename: user.middlename || '',
        suffixname: user.suffixname || '',
        lastname: user.lastname || '',
        username: user.username || '',
        email: user.email || '',
        password: '',
        photo: null as File | null,
        _method: 'PATCH'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(`/users/${user.id}`, {
            forceFormData: true,
            onSuccess: () => {
                setData('password', '');
            },
        });
    }

    useEffect(() => {
        console.log(errors);
    }, [errors]);

    return (
        <AppLayout breadcrumbs={breadcrumbs} >
            <Head title="Edit User" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Edit User</CardTitle>
                        <CardDescription>
                            Update the user information below
                        </CardDescription>

                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} encType='multipart/form-data'>
                            <div className="grid grid-cols-3 gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="prefix">Prefix</Label>
                                    <Select value={data.prefixname} onValueChange={(value) => setData('prefixname', value)}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Prefix" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {['Mr.', 'Mrs.', 'Ms.'].map((prefix) => (
                                                <SelectItem key={prefix} value={prefix}>
                                                    {prefix}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.prefixname && <div className="text-sm text-red-600">{errors.prefixname}</div>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="firstname">First Name</Label>
                                    <Input id="firstname" value={data.firstname} onChange={(e) => setData('firstname', e.target.value)} placeholder="First Name" />
                                    {errors.firstname && <div className="text-sm text-red-600">{errors.firstname}</div>}
                                </div>
                                <div className='grid gap-2'>
                                    <Label htmlFor="middlename">Middle Name</Label>
                                    <Input id="middlename" value={data.middlename} onChange={(e) => setData('middlename', e.target.value)} placeholder="Middle Name" />
                                    {errors.middlename && <div className="text-sm text-red-600">{errors.middlename}</div>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="lastname">Last Name</Label>
                                    <Input id="lastname" value={data.lastname} onChange={(e) => setData('lastname', e.target.value)} placeholder="Last Name" />
                                    {errors.lastname && <div className="text-sm text-red-600">{errors.lastname}</div>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="suffixname">Suffix</Label>
                                    <Input id="suffixname" value={data.suffixname} onChange={(e) => setData('suffixname', e.target.value)} placeholder="Suffix" />
                                    {errors.suffixname && <div className="text-sm text-red-600">{errors.suffixname}</div>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="username">Username</Label>
                                    <Input id="username" value={data.username} onChange={(e) => setData('username', e.target.value)} placeholder="Username" />
                                    {errors.username && <div className="text-sm text-red-600">{errors.username}</div>}
                                </div>

                                <div className="grid gap-2 2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} placeholder="Email" />
                                    {errors.email && <div className="text-sm text-red-600">{errors.email}</div>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input id="password" type="password" value={data.password} onChange={(e) => setData('password', e.target.value)} placeholder="Leave blank to keep current password" />
                                    {errors.password && <div className="text-sm text-red-600">{errors.password}</div>}
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="photo">Photo</Label>
                                    {user.photo && typeof user.photo === 'string' && (
                                        <div className="mb-2">
                                            <img src={`/storage/${user.photo}`} alt="Current photo" className="w-16 h-16 rounded-full object-cover" />
                                            <p className="text-sm text-gray-500 mt-1">Current photo</p>
                                        </div>
                                    )}
                                    <Input id="photo" type="file" onChange={(e) => setData('photo', e.target.files ? e.target.files[0] : null)} />
                                    <p className="text-sm text-gray-500">Leave empty to keep current photo</p>
                                    {errors.photo && <div className="text-sm text-red-600">{errors.photo}</div>}
                                </div>
                            </div>

                            <div className='mt-4 flex justify-end'>
                                <Button type="submit" disabled={processing}> {processing && <Spinner />} Update User</Button>
                            </div>
                        </form>
                    </CardContent>

                </Card>
            </div>

        </AppLayout >
    );
}

export default Edit;
