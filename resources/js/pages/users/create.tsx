import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { BreadcrumbItem } from '@/types';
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
    }
];

const Create = () => {

    const { data, setData, post, processing, errors, reset } = useForm({
        prefixname: '',
        firstname: '',
        middlename: '',
        suffix: '',
        lastname: '',
        username: '',
        email: '',
        password: '',
        photo: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/users', {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    }

    useEffect(() => {
        console.log(errors);
    }, [errors]);

    return (
        <AppLayout breadcrumbs={breadcrumbs} >
            <Head title="Create User" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Create User</CardTitle>
                        <CardDescription>
                            Fill in the form below to create a new user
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
                                    <Input id="middlename" placeholder="Middle Name" />
                                    {errors.middlename && <div className="text-sm text-red-600">{errors.middlename}</div>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="lastname">Last Name</Label>
                                    <Input id="lastname" value={data.lastname} onChange={(e) => setData('lastname', e.target.value)} placeholder="Last Name" />
                                    {errors.lastname && <div className="text-sm text-red-600">{errors.lastname}</div>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="suffix">Suffix</Label>
                                    <Input id="suffix" value={data.suffix} onChange={(e) => setData('suffix', e.target.value)} placeholder="Suffix" />
                                    {errors.suffix && <div className="text-sm text-red-600">{errors.suffix}</div>}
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
                                    <Input id="password" type="password" value={data.password} onChange={(e) => setData('password', e.target.value)} placeholder="Password" />
                                    {errors.password && <div className="text-sm text-red-600">{errors.password}</div>}
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="photo">Photo</Label>
                                    <Input id="photo" type="file" onChange={(e) => setData('photo', e.target.files ? e.target.files[0] : null)} />
                                    {errors.photo && <div className="text-sm text-red-600">{errors.photo}</div>}
                                </div>
                            </div>

                            <div className='mt-4 flex justify-end'>
                                <Button type="submit" disabled={processing}> {processing && <Spinner />} Create User</Button>
                            </div>
                        </form>
                    </CardContent>

                </Card>
            </div>

        </AppLayout >
    );
}

export default Create;
