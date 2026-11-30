
import { useState } from 'react';
import { Users, Plus, Search, Home, X } from 'lucide-react';

function Residents() {
    const [residents, setResidents] = useState([
        { id: 1, name: 'Rahul Patel', flat: 'A-101', phone: '9876543210', type: 'Owner' },
        { id: 2, name: 'Neha Shah', flat: 'A-102', phone: '9876543211', type: 'Tenant' },
        { id: 3, name: 'Amit Mehta', flat: 'B-201', phone: '9876543212', type: 'Owner' },
    ]);

    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        name: '',
        flat: '',
        phone: '',
        type: 'Owner',
    });

    const handleAddResident = (e) => {
        e.preventDefault();

        setResidents([
            ...residents,
            { ...form, id: Date.now() },
        ]);

        setForm({ name: '', flat: '', phone: '', type: 'Owner' });
        setShowForm(false);
    };

    const filteredResidents = residents.filter((resident) =>
        `${resident.name} ${resident.flat} ${resident.phone}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Residents & Flats</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage your society residents and flat assignments.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                >
                    <Plus size={18} />
                    Add Resident
                </button>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-lotus-100 bg-white p-5">
                    <Users className="mb-3 text-lotus-700" />
                    <p className="text-sm text-gray-500">Total Residents</p>
                    <h2 className="mt-1 text-2xl font-bold">{residents.length}</h2>
                </div>

                <div className="rounded-xl border border-lotus-100 bg-white p-5">
                    <Home className="mb-3 text-lotus-700" />
                    <p className="text-sm text-gray-500">Occupied Flats</p>
                    <h2 className="mt-1 text-2xl font-bold">
                        {new Set(residents.map((r) => r.flat)).size}
                    </h2>
                </div>

                <div className="rounded-xl border border-lotus-100 bg-white p-5">
                    <Users className="mb-3 text-lotus-700" />
                    <p className="text-sm text-gray-500">Owners</p>
                    <h2 className="mt-1 text-2xl font-bold">
                        {residents.filter((r) => r.type === 'Owner').length}
                    </h2>
                </div>
            </div>

            <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                <div className="relative mb-5 max-w-sm">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search name, flat or phone..."
                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b bg-lotus-50 text-gray-600">
                                <th className="p-3">Resident Name</th>
                                <th className="p-3">Flat Number</th>
                                <th className="p-3">Phone</th>
                                <th className="p-3">Resident Type</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredResidents.map((resident) => (
                                <tr key={resident.id} className="border-b border-gray-100">
                                    <td className="p-3 font-medium text-gray-800">{resident.name}</td>
                                    <td className="p-3">{resident.flat}</td>
                                    <td className="p-3">{resident.phone}</td>
                                    <td className="p-3">
                                        <span className="rounded-full bg-lotus-100 px-3 py-1 text-xs font-medium text-lotus-800">
                                            {resident.type}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {filteredResidents.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="p-6 text-center text-gray-500">
                                        No residents found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold">Add New Resident</h2>
                            <button onClick={() => setShowForm(false)} aria-label="Close">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleAddResident} className="space-y-4">
                            <input
                                required
                                placeholder="Resident name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            />

                            <input
                                required
                                placeholder="Flat number (e.g. A-101)"
                                value={form.flat}
                                onChange={(e) => setForm({ ...form, flat: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            />

                            <input
                                required
                                type="tel"
                                pattern="[0-9]{10}"
                                placeholder="10-digit phone number"
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            />

                            <select
                                value={form.type}
                                onChange={(e) => setForm({ ...form, type: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            >
                                <option value="Owner">Owner</option>
                                <option value="Tenant">Tenant</option>
                            </select>

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-lotus-700 py-3 font-medium text-white hover:bg-lotus-800"
                            >
                                Add Resident
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Residents;
