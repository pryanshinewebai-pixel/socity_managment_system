
import { useState } from 'react';
import {
    Plus, Search, Building2, MapPin, Users, MoreVertical, X, ArrowLeft
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Card, CardContent, CardHeader, CardTitle
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

const initialSocieties = [
    {
        id: 1,
        name: 'Green Valley Residency',
        registration: 'REG-001',
        location: 'Ahmedabad, Gujarat',
        address: 'Satellite Road',
        flats: 120,
        residents: 450,
        phone: '9876543210',
        email: 'greenvalley@example.com',
        status: 'Active',
    },
    {
        id: 2,
        name: 'Sunshine Heights',
        registration: 'REG-002',
        location: 'Surat, Gujarat',
        address: 'Adajan',
        flats: 85,
        residents: 320,
        phone: '9876543211',
        email: 'sunshine@example.com',
        status: 'Active',
    },
    {
        id: 3,
        name: 'Royal Orchid Society',
        registration: 'REG-003',
        location: 'Vadodara, Gujarat',
        address: 'Alkapuri',
        flats: 150,
        residents: 510,
        phone: '9876543212',
        email: 'royalorchid@example.com',
        status: 'Inactive',
    },
];

const emptyForm = {
    name: '',
    registration: '',
    address: '',
    city: '',
    state: 'Gujarat',
    flats: '',
    phone: '',
    email: '',
};

function Societies() {
    const [societies, setSocieties] = useState(initialSocieties);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const navigate = useNavigate();

    const filteredSocieties = societies.filter((society) =>
        society.name.toLowerCase().includes(search.toLowerCase()) ||
        society.location.toLowerCase().includes(search.toLowerCase())
    );

    const totalFlats = societies.reduce(
        (total, society) => total + society.flats, 0
    );

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newSociety = {
            id: Date.now(),
            ...form,
            flats: Number(form.flats),
            residents: 0,
            location: `${form.city}, ${form.state}`,
            status: 'Active',
        };

        setSocieties([...societies, newSociety]);
        setForm(emptyForm);
        setShowForm(false);
    };

    const inputClass =
        'w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-lotus-500 focus:ring-2 focus:ring-lotus-100';

    return (
        <div className="space-y-6">

            {showForm ? (
                <>
                    <div className="flex items-center gap-3">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setShowForm(false)}
                            type="button"
                        >
                            <ArrowLeft size={18} />
                        </Button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Add New Society</h1>
                            <p className="text-sm text-gray-500">
                                Enter the details to register a society.
                            </p>
                        </div>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Society Information</CardTitle>
                        </CardHeader>

                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid gap-5 sm:grid-cols-2">

                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium">
                                            Society Name *
                                        </label>
                                        <input
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Enter society name"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium">
                                            Registration Number *
                                        </label>
                                        <input
                                            name="registration"
                                            value={form.registration}
                                            onChange={handleChange}
                                            placeholder="Enter registration number"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium">
                                            Address *
                                        </label>
                                        <input
                                            name="address"
                                            value={form.address}
                                            onChange={handleChange}
                                            placeholder="Enter society address"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium">
                                            City *
                                        </label>
                                        <input
                                            name="city"
                                            value={form.city}
                                            onChange={handleChange}
                                            placeholder="Enter city"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium">
                                            State *
                                        </label>
                                        <input
                                            name="state"
                                            value={form.state}
                                            onChange={handleChange}
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium">
                                            Total Flats *
                                        </label>
                                        <input
                                            name="flats"
                                            type="number"
                                            min="1"
                                            value={form.flats}
                                            onChange={handleChange}
                                            placeholder="Enter number of flats"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-sm font-medium">
                                            Contact Number *
                                        </label>
                                        <input
                                            name="phone"
                                            type="tel"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="Enter contact number"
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
                                        <Plus size={17} />
                                        Create Society
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </>
            ) : (
                <>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Society Management
                            </h1>
                            <p className="mt-1 text-gray-500">
                                Manage and monitor all registered societies.
                            </p>
                        </div>

                        <Button
                            onClick={() => setShowForm(true)}
                            className="bg-lotus-700 text-white hover:bg-lotus-800"
                        >
                            <Plus size={18} />
                            Add Society
                        </Button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm text-gray-500">
                                    Total Societies
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold">{societies.length}</p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm text-gray-500">
                                    Active Societies
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold text-green-600">
                                    {societies.filter((s) => s.status === 'Active').length}
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm text-gray-500">
                                    Total Flats
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold">{totalFlats}</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <CardTitle>Registered Societies</CardTitle>

                                <div className="relative w-full sm:w-72">
                                    <Search
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Search societies..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                                    />
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent>
                            <div className="space-y-3">
                                {filteredSocieties.map((society) => (
                                    <div
                                        key={society.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-100 p-4 hover:bg-lotus-50/40"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl bg-lotus-100 p-3 text-lotus-700">
                                                <Building2 size={22} />
                                            </div>

                                            <div>
                                                <button
                                                    type="button"
                                                    onClick={() => navigate(`/super-admin/societies/${society.id}`)}
                                                    className="text-left font-semibold text-gray-900 hover:text-lotus-700"
                                                >
                                                    {society.name}
                                                </button>
                                                <p className="flex items-center gap-1 text-sm text-gray-500">
                                                    <MapPin size={14} />
                                                    {society.location}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-6 text-sm text-gray-600">
                                            <span>{society.flats} Flats</span>
                                            <span className="flex items-center gap-1">
                                                <Users size={15} />
                                                {society.residents}
                                            </span>
                                            <Badge variant={society.status === 'Active' ? 'default' : 'secondary'}>
                                                {society.status}
                                            </Badge>
                                            <button
                                                type="button"
                                                className="rounded-lg p-2 hover:bg-gray-100"
                                                aria-label={`More options for ${society.name}`}
                                            >
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {filteredSocieties.length === 0 && (
                                    <p className="py-8 text-center text-sm text-gray-500">
                                        No societies found.
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    );
}

export default Societies;
