
import { useMemo, useState } from 'react';
import {
    Users,
    UserPlus,
    Search,
    Clock,
    CheckCircle,
    LogOut,
    X,
    Eye,
    CalendarDays,
    Truck,
    Filter,
} from 'lucide-react';

const today = new Date().toISOString().slice(0, 10);

const initialVisitors = [
    {
        id: 1,
        name: 'Rahul Sharma',
        phone: '9876543210',
        flat: 'A-101',
        category: 'Guest',
        purpose: 'Meeting resident',
        vehicle: '',
        visitDate: today,
        entryTime: '10:30 AM',
        exitTime: '',
        status: 'Inside',
    },
    {
        id: 2,
        name: 'Amit Delivery',
        phone: '9876501234',
        flat: 'B-204',
        category: 'Delivery',
        purpose: 'Parcel delivery',
        vehicle: 'GJ01AB1234',
        visitDate: today,
        entryTime: '',
        exitTime: '',
        status: 'Pending',
    },
    {
        id: 3,
        name: 'Priya Patel',
        phone: '9898989898',
        flat: 'A-302',
        category: 'Guest',
        purpose: 'Family visit',
        vehicle: '',
        visitDate: today,
        entryTime: '09:45 AM',
        exitTime: '10:20 AM',
        status: 'Exited',
    },
    {
        id: 4,
        name: 'Suresh Kumar',
        phone: '9876123456',
        flat: 'C-105',
        category: 'Vendor',
        purpose: 'Electrical repair',
        vehicle: '',
        visitDate: today,
        entryTime: '',
        exitTime: '',
        status: 'Rejected',
    },
];

const categories = ['Guest', 'Delivery', 'Maid', 'Driver', 'Vendor', 'Other'];

const statusStyles = {
    Inside: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Exited: 'bg-gray-100 text-gray-700',
    Rejected: 'bg-red-100 text-red-700',
};

const getCurrentTime = () =>
    new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
    });

function Visitors() {
    const [visitors, setVisitors] = useState(initialVisitors);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [dateFilter, setDateFilter] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [selectedVisitor, setSelectedVisitor] = useState(null);

    const [form, setForm] = useState({
        name: '',
        phone: '',
        flat: '',
        category: 'Guest',
        purpose: '',
        vehicle: '',
    });

    const todayVisitors = visitors.filter(
        visitor => visitor.visitDate === today
    ).length;

    const insideVisitors = visitors.filter(
        visitor => visitor.status === 'Inside'
    ).length;

    const pendingVisitors = visitors.filter(
        visitor => visitor.status === 'Pending'
    ).length;

    const completedVisitors = visitors.filter(
        visitor => visitor.status === 'Exited'
    ).length;

    const filteredVisitors = useMemo(() => {
        return visitors.filter(visitor => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                visitor.name.toLowerCase().includes(searchText) ||
                visitor.phone.includes(search) ||
                visitor.flat.toLowerCase().includes(searchText);

            const matchesCategory =
                categoryFilter === 'All' ||
                visitor.category === categoryFilter;

            const matchesStatus =
                statusFilter === 'All' ||
                visitor.status === statusFilter;

            const matchesDate =
                !dateFilter || visitor.visitDate === dateFilter;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesStatus &&
                matchesDate
            );
        });
    }, [visitors, search, categoryFilter, statusFilter, dateFilter]);

    const handleSubmit = e => {
        e.preventDefault();

        const newVisitor = {
            id: Date.now(),
            ...form,
            visitDate: today,
            entryTime: '',
            exitTime: '',
            status: 'Pending',
        };

        setVisitors(prev => [newVisitor, ...prev]);

        setForm({
            name: '',
            phone: '',
            flat: '',
            category: 'Guest',
            purpose: '',
            vehicle: '',
        });

        setShowForm(false);
    };

    const updateStatus = (id, status) => {
        setVisitors(prev =>
            prev.map(visitor => {
                if (visitor.id !== id) return visitor;

                if (status === 'Inside') {
                    return {
                        ...visitor,
                        status: 'Inside',
                        entryTime: getCurrentTime(),
                        exitTime: '',
                    };
                }

                return { ...visitor, status };
            })
        );

        setSelectedVisitor(null);
    };

    const markExit = id => {
        setVisitors(prev =>
            prev.map(visitor =>
                visitor.id === id
                    ? {
                        ...visitor,
                        status: 'Exited',
                        exitTime: getCurrentTime(),
                    }
                    : visitor
            )
        );

        setSelectedVisitor(null);
    };

    const openVisitorDetails = visitor => {
        setSelectedVisitor(visitor);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Visitor Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Register visitors and track their entry, exit and visit history.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                >
                    <UserPlus size={18} />
                    Register Visitor
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Today's Visitors"
                    value={todayVisitors}
                    icon={<Users size={21} />}
                    color="bg-blue-100 text-blue-700"
                />

                <StatCard
                    title="Currently Inside"
                    value={insideVisitors}
                    icon={<UserPlus size={21} />}
                    color="bg-green-100 text-green-700"
                />

                <StatCard
                    title="Pending Approval"
                    value={pendingVisitors}
                    icon={<Clock size={21} />}
                    color="bg-yellow-100 text-yellow-700"
                />

                <StatCard
                    title="Completed Visits"
                    value={completedVisitors}
                    icon={<CheckCircle size={21} />}
                    color="bg-gray-100 text-gray-700"
                />
            </div>

            {/* Category Summary */}
            <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                <h2 className="mb-4 font-semibold text-gray-800">
                    Visitor Categories
                </h2>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() =>
                                setCategoryFilter(
                                    categoryFilter === category ? 'All' : category
                                )
                            }
                            className={`rounded-lg border p-3 text-left transition ${categoryFilter === category
                                ? 'border-lotus-500 bg-lotus-50'
                                : 'border-gray-100 hover:border-lotus-200'
                                }`}
                        >
                            <p className="text-sm text-gray-500">{category}</p>
                            <p className="mt-1 text-xl font-bold text-gray-800">
                                {visitors.filter(v => v.category === category).length}
                            </p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Visitor History and Records */}
            <div className="rounded-xl border border-lotus-100 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-gray-100 p-4">
                    <div>
                        <h2 className="font-semibold text-gray-800">
                            Visitor History & Records
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            View current visitors and previous visit records.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search name, phone or flat..."
                                className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                            />
                        </div>

                        <div className="relative">
                            <Filter
                                size={16}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <select
                                value={categoryFilter}
                                onChange={e => setCategoryFilter(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-lotus-500"
                            >
                                <option value="All">All Categories</option>
                                {categories.map(category => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <select
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-lotus-500"
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="Inside">Currently Inside</option>
                            <option value="Exited">Exited</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <div className="relative">
                            <CalendarDays
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="date"
                                value={dateFilter}
                                onChange={e => setDateFilter(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-lotus-500"
                            />
                        </div>
                    </div>

                    {(search || categoryFilter !== 'All' || statusFilter !== 'All' || dateFilter) && (
                        <button
                            onClick={() => {
                                setSearch('');
                                setCategoryFilter('All');
                                setStatusFilter('All');
                                setDateFilter('');
                            }}
                            className="self-start text-sm font-medium text-lotus-700 hover:underline"
                        >
                            Clear all filters
                        </button>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[950px] text-left text-sm">
                        <thead className="bg-lotus-50 text-gray-600">
                            <tr>
                                <th className="px-5 py-3 font-medium">Visitor</th>
                                <th className="px-5 py-3 font-medium">Flat</th>
                                <th className="px-5 py-3 font-medium">Category</th>
                                <th className="px-5 py-3 font-medium">Visit Date</th>
                                <th className="px-5 py-3 font-medium">Entry</th>
                                <th className="px-5 py-3 font-medium">Exit</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 text-right font-medium">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredVisitors.map(visitor => (
                                <tr key={visitor.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <p className="font-medium text-gray-800">
                                            {visitor.name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {visitor.phone}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4 font-medium text-gray-700">
                                        {visitor.flat}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {visitor.category}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {visitor.visitDate}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {visitor.entryTime || '—'}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600">
                                        {visitor.exitTime || '—'}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[visitor.status]
                                                }`}
                                        >
                                            {visitor.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4 text-right">
                                        <button
                                            onClick={() => openVisitorDetails(visitor)}
                                            className="rounded-lg p-2 text-lotus-700 hover:bg-lotus-50"
                                            title="View details"
                                        >
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredVisitors.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="px-5 py-10 text-center text-gray-500">
                                        No visitor records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
                    Showing {filteredVisitors.length} of {visitors.length} visitor records
                </div>
            </div>

            {/* Register Visitor Modal */}
            {showForm && (
                <Modal
                    title="Register New Visitor"
                    onClose={() => setShowForm(false)}
                >
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <FormField label="Visitor Name">
                            <input
                                required
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                placeholder="Enter visitor name"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Phone Number">
                            <input
                                required
                                type="tel"
                                pattern="[0-9]{10}"
                                title="Enter a 10-digit phone number"
                                value={form.phone}
                                onChange={e => setForm({ ...form, phone: e.target.value })}
                                placeholder="10-digit mobile number"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Flat Number">
                            <input
                                required
                                value={form.flat}
                                onChange={e => setForm({ ...form, flat: e.target.value })}
                                placeholder="Example: A-101"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Visitor Category">
                            <select
                                value={form.category}
                                onChange={e => setForm({ ...form, category: e.target.value })}
                                className="form-input"
                            >
                                {categories.map(category => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </FormField>

                        <FormField label="Purpose of Visit">
                            <input
                                required
                                value={form.purpose}
                                onChange={e => setForm({ ...form, purpose: e.target.value })}
                                placeholder="Example: Parcel delivery"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Vehicle Number (Optional)">
                            <input
                                value={form.vehicle}
                                onChange={e => setForm({ ...form, vehicle: e.target.value })}
                                placeholder="Example: GJ01AB1234"
                                className="form-input"
                            />
                        </FormField>

                        <div className="rounded-lg bg-yellow-50 p-3 text-xs text-yellow-800">
                            The visitor will be registered as Pending until their entry is approved.
                        </div>

                        <div className="flex justify-end gap-3 pt-3">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-lotus-700 px-4 py-2 text-sm font-medium text-white hover:bg-lotus-800"
                            >
                                Register Visitor
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* Visitor Details Modal */}
            {selectedVisitor && (
                <Modal
                    title="Visitor Details"
                    onClose={() => setSelectedVisitor(null)}
                >
                    <div className="space-y-3 text-sm">
                        <Detail label="Name" value={selectedVisitor.name} />
                        <Detail label="Phone" value={selectedVisitor.phone} />
                        <Detail label="Flat Number" value={selectedVisitor.flat} />
                        <Detail label="Category" value={selectedVisitor.category} />
                        <Detail label="Purpose" value={selectedVisitor.purpose} />
                        <Detail label="Vehicle Number" value={selectedVisitor.vehicle || 'Not provided'} />
                        <Detail label="Visit Date" value={selectedVisitor.visitDate} />
                        <Detail label="Entry Time" value={selectedVisitor.entryTime || 'Not entered'} />
                        <Detail label="Exit Time" value={selectedVisitor.exitTime || 'Not exited'} />
                        <Detail label="Status" value={selectedVisitor.status} />
                    </div>

                    <div className="mt-6 flex flex-wrap justify-end gap-2">
                        {selectedVisitor.status === 'Pending' && (
                            <>
                                <button
                                    onClick={() => updateStatus(selectedVisitor.id, 'Rejected')}
                                    className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                                >
                                    Reject
                                </button>

                                <button
                                    onClick={() => updateStatus(selectedVisitor.id, 'Inside')}
                                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                                >
                                    Approve & Record Entry
                                </button>
                            </>
                        )}

                        {selectedVisitor.status === 'Inside' && (
                            <button
                                onClick={() => markExit(selectedVisitor.id)}
                                className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2 text-sm font-medium text-white hover:bg-lotus-800"
                            >
                                <LogOut size={16} />
                                Mark Exit
                            </button>
                        )}
                    </div>
                </Modal>
            )}
        </div>
    );
}

function StatCard({ title, value, icon, color }) {
    return (
        <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>
                <div className={`rounded-lg p-2 ${color}`}>
                    {icon}
                </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-800">{value}</p>
        </div>
    );
}

function FormField({ label, children }) {
    return (
        <label className="block space-y-1.5">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            {children}
        </label>
    );
}

function Detail({ label, value }) {
    return (
        <div className="flex justify-between gap-4 border-b border-gray-100 pb-2">
            <span className="text-gray-500">{label}</span>
            <span className="text-right font-medium text-gray-800">{value}</span>
        </div>
    );
}

function Modal({ title, onClose, children }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1 text-gray-500 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

export default Visitors;
