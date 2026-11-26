
import { useState } from 'react';
import { Plus, Search, Users, Mail, Building2, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const initialAdmins = [
    {
        id: 1,
        name: 'Rahul Patel',
        email: 'rahul@example.com',
        phone: '9876543210',
        society: 'Green Valley Residency',
        status: 'Active',
    },
    {
        id: 2,
        name: 'Neha Shah',
        email: 'neha@example.com',
        phone: '9876543211',
        society: 'Sunshine Heights',
        status: 'Active',
    },
    {
        id: 3,
        name: 'Amit Mehta',
        email: 'amit@example.com',
        phone: '9876543212',
        society: 'Royal Orchid Society',
        status: 'Inactive',
    },
];

const emptyForm = {
    name: '',
    email: '',
    phone: '',
    society: '',
};

function Admins() {
    const [admins, setAdmins] = useState(initialAdmins);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(emptyForm);

    const filteredAdmins = admins.filter((admin) =>
        `${admin.name} ${admin.email} ${admin.society}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newAdmin = {
            id: Date.now(),
            ...form,
            status: 'Active',
        };

        setAdmins([...admins, newAdmin]);
        setForm(emptyForm);
        setShowForm(false);
    };

    const activeCount = admins.filter(
        (admin) => admin.status === 'Active'
    ).length;

    const inputClass =
        'w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-lotus-500 focus:ring-2 focus:ring-lotus-100';

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Admin Management
                    </h1>
                    <p className="mt-1 text-gray-500">
                        Manage administrators assigned to different societies.
                    </p>
                </div>

                <Button
                    onClick={() => setShowForm(true)}
                    className="bg-lotus-700 text-white hover:bg-lotus-800"
                >
                    <Plus size={18} />
                    Add Admin
                </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm text-gray-500">
                            Total Admins
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">{admins.length}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm text-gray-500">
                            Active Admins
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-green-600">
                            {activeCount}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm text-gray-500">
                            Inactive Admins
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">
                            {admins.length - activeCount}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {showForm && (
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Add Society Admin</CardTitle>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                aria-label="Close form"
                                className="rounded-lg p-2 hover:bg-gray-100"
                            >
                                <X size={18} />
                            </button>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium">
                                        Full Name *
                                    </label>
                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Enter admin name"
                                        className={inputClass}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium">
                                        Email Address *
                                    </label>
                                    <input
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="Enter email address"
                                        className={inputClass}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium">
                                        Phone Number *
                                    </label>
                                    <input
                                        name="phone"
                                        type="tel"
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                        className={inputClass}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium">
                                        Assign Society *
                                    </label>
                                    <input
                                        name="society"
                                        value={form.society}
                                        onChange={handleChange}
                                        placeholder="Enter society name"
                                        className={inputClass}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-5">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setShowForm(false);
                                        setForm(emptyForm);
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className="bg-lotus-700 text-white hover:bg-lotus-800"
                                >
                                    Create Admin
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <CardTitle>Registered Admins</CardTitle>

                        <div className="relative w-full sm:w-72">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search admins..."
                                className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                            />
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="space-y-3">
                        {filteredAdmins.map((admin) => (
                            <div
                                key={admin.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-100 p-4 hover:bg-lotus-50/40"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lotus-100 font-semibold text-lotus-800">
                                        {admin.name.charAt(0).toUpperCase()}
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-900">
                                            {admin.name}
                                        </h3>
                                        <p className="flex items-center gap-1 text-sm text-gray-500">
                                            <Mail size={14} />
                                            {admin.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-sm">
                                    <span className="flex items-center gap-2 text-gray-600">
                                        <Building2 size={16} />
                                        {admin.society}
                                    </span>

                                    <Badge
                                        variant={
                                            admin.status === 'Active' ? 'default' : 'secondary'
                                        }
                                    >
                                        {admin.status}
                                    </Badge>
                                </div>
                            </div>
                        ))}

                        {filteredAdmins.length === 0 && (
                            <p className="py-8 text-center text-sm text-gray-500">
                                No admins found.
                            </p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default Admins;
