
import { useMemo, useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    Eye,
    X,
    MessageSquareWarning,
    Clock,
    CheckCircle,
    AlertTriangle,
    ImagePlus,
    Trash2,
} from 'lucide-react';

const initialComplaints = [
    {
        id: 1001,
        title: 'Lift not working',
        resident: 'Rahul Patel',
        flat: 'A-101',
        category: 'Lift',
        priority: 'Emergency',
        description: 'The lift has stopped working on the second floor.',
        assignedTo: 'Maintenance Team',
        status: 'In Progress',
        date: '2026-11-25',
        resolution: '',
        photo: '',
    },
    {
        id: 1002,
        title: 'Water leakage in bathroom',
        resident: 'Neha Shah',
        flat: 'A-102',
        category: 'Plumbing',
        priority: 'High',
        description: 'Water is leaking from the bathroom ceiling.',
        assignedTo: 'Ramesh - Plumber',
        status: 'Open',
        date: '2026-11-26',
        resolution: '',
        photo: '',
    },
    {
        id: 1003,
        title: 'Corridor lights not working',
        resident: 'Amit Mehta',
        flat: 'B-201',
        category: 'Electrical',
        priority: 'Medium',
        description: 'Lights near the third-floor corridor are not working.',
        assignedTo: 'Electrical Team',
        status: 'Resolved',
        date: '2026-11-20',
        resolution: 'Replaced the damaged lights.',
        photo: '',
    },
];

const categories = [
    'Plumbing',
    'Electrical',
    'Lift',
    'Housekeeping',
    'Security',
    'Parking',
    'Noise',
    'Other',
];

const staffMembers = [
    'Maintenance Team',
    'Ramesh - Plumber',
    'Electrical Team',
    'Housekeeping Team',
    'Security Team',
];

const emptyForm = {
    title: '',
    resident: '',
    flat: '',
    category: 'Plumbing',
    priority: 'Medium',
    description: '',
    assignedTo: '',
    photo: '',
};

function Complaints() {
    const [complaints, setComplaints] = useState(initialComplaints);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [showForm, setShowForm] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [resolution, setResolution] = useState('');

    const totals = useMemo(() => ({
        total: complaints.length,
        open: complaints.filter(item => item.status === 'Open').length,
        progress: complaints.filter(item => item.status === 'In Progress').length,
        resolved: complaints.filter(item => item.status === 'Resolved').length,
    }), [complaints]);

    const filteredComplaints = complaints.filter(item => {
        const searchText = [
            item.title,
            item.resident,
            item.flat,
            item.category,
        ].join(' ').toLowerCase();

        return (
            searchText.includes(search.toLowerCase()) &&
            (statusFilter === 'All' || item.status === statusFilter) &&
            (priorityFilter === 'All' || item.priority === priorityFilter)
        );
    });

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
            alert('Please upload a PNG, JPG or WEBP image.');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5 MB.');
            e.target.value = '';
            return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
            setForm(previous => ({
                ...previous,
                photo: reader.result,
            }));
        };

        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newComplaint = {
            ...form,
            id: Date.now(),
            status: 'Open',
            assignedTo: form.assignedTo || 'Unassigned',
            date: new Date().toISOString().slice(0, 10),
            resolution: '',
        };

        setComplaints(previous => [newComplaint, ...previous]);
        setForm(emptyForm);
        setShowForm(false);
    };

    const updateComplaint = (id, updates) => {
        setComplaints(previous =>
            previous.map(item =>
                item.id === id ? { ...item, ...updates } : item
            )
        );

        setSelectedComplaint(previous =>
            previous ? { ...previous, ...updates } : null
        );
    };

    const statusStyle = {
        Open: 'bg-blue-100 text-blue-700',
        'In Progress': 'bg-orange-100 text-orange-700',
        Resolved: 'bg-green-100 text-green-700',
        Rejected: 'bg-red-100 text-red-700',
    };

    const priorityStyle = {
        Low: 'bg-gray-100 text-gray-700',
        Medium: 'bg-blue-100 text-blue-700',
        High: 'bg-orange-100 text-orange-700',
        Emergency: 'bg-red-100 text-red-700',
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Complaints Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage resident complaints, staff assignments and resolutions.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                >
                    <Plus size={18} />
                    Add Complaint
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    { title: 'Total Complaints', value: totals.total, icon: MessageSquareWarning },
                    { title: 'Open', value: totals.open, icon: AlertTriangle },
                    { title: 'In Progress', value: totals.progress, icon: Clock },
                    { title: 'Resolved', value: totals.resolved, icon: CheckCircle },
                ].map(card => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <p className="text-sm text-gray-500">{card.title}</p>
                                <Icon size={20} className="text-lotus-700" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {card.value}
                            </h2>
                        </div>
                    );
                })}
            </div>

            <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                    <div className="relative min-w-52 flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search complaint, resident or flat..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Filter size={17} className="text-gray-400" />

                        <select
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 p-2.5 text-sm"
                        >
                            <option value="All">All Statuses</option>
                            <option>Open</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                            <option>Rejected</option>
                        </select>

                        <select
                            value={priorityFilter}
                            onChange={e => setPriorityFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 p-2.5 text-sm"
                        >
                            <option value="All">All Priorities</option>
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            <option>Emergency</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[950px] text-left text-sm">
                        <thead>
                            <tr className="border-b bg-lotus-50 text-gray-600">
                                <th className="p-3">Complaint</th>
                                <th className="p-3">Resident</th>
                                <th className="p-3">Category</th>
                                <th className="p-3">Priority</th>
                                <th className="p-3">Assigned To</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredComplaints.map(item => (
                                <tr key={item.id} className="border-b border-gray-100">
                                    <td className="p-3">
                                        <p className="font-medium text-gray-800">{item.title}</p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            #{item.id} · {item.date}
                                        </p>
                                    </td>
                                    <td className="p-3">
                                        {item.resident}
                                        <p className="text-xs text-gray-400">{item.flat}</p>
                                    </td>
                                    <td className="p-3">{item.category}</td>
                                    <td className="p-3">
                                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${priorityStyle[item.priority]}`}>
                                            {item.priority}
                                        </span>
                                    </td>
                                    <td className="p-3">{item.assignedTo}</td>
                                    <td className="p-3">
                                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[item.status]}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => {
                                                setSelectedComplaint(item);
                                                setResolution(item.resolution || '');
                                            }}
                                            className="flex items-center gap-1 font-medium text-lotus-700 hover:underline"
                                        >
                                            <Eye size={16} />
                                            Review
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredComplaints.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-gray-500">
                                        No complaints match your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="mt-4 text-xs text-gray-400">
                    Showing {filteredComplaints.length} of {complaints.length} complaints
                </p>
            </div>

            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-8 w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    Register New Complaint
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Add complaint details and assign a team.
                                </p>
                            </div>
                            <button
                                onClick={() => setShowForm(false)}
                                aria-label="Close"
                                className="rounded-lg p-2 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                            <label className="text-sm font-medium text-gray-600">
                                Complaint Title *
                                <input
                                    required
                                    value={form.title}
                                    onChange={e => setForm({ ...form, title: e.target.value })}
                                    placeholder="e.g. Lift repair required"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Resident Name *
                                <input
                                    required
                                    value={form.resident}
                                    onChange={e => setForm({ ...form, resident: e.target.value })}
                                    placeholder="Resident name"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Flat Number *
                                <input
                                    required
                                    value={form.flat}
                                    onChange={e => setForm({ ...form, flat: e.target.value })}
                                    placeholder="e.g. A-101"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Category *
                                <select
                                    value={form.category}
                                    onChange={e => setForm({ ...form, category: e.target.value })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                >
                                    {categories.map(category => (
                                        <option key={category}>{category}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Priority *
                                <select
                                    value={form.priority}
                                    onChange={e => setForm({ ...form, priority: e.target.value })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                >
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                    <option>Emergency</option>
                                </select>
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Assign Staff
                                <select
                                    value={form.assignedTo}
                                    onChange={e => setForm({ ...form, assignedTo: e.target.value })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                >
                                    <option value="">Not assigned yet</option>
                                    {staffMembers.map(member => (
                                        <option key={member}>{member}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="text-sm font-medium text-gray-600 sm:col-span-2">
                                Complaint Description *
                                <textarea
                                    required
                                    rows="3"
                                    value={form.description}
                                    onChange={e => setForm({ ...form, description: e.target.value })}
                                    placeholder="Describe the issue..."
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <div className="sm:col-span-2">
                                <label className="text-sm font-medium text-gray-600">
                                    Upload Complaint Photo
                                </label>
                                <div className="mt-2 rounded-xl border-2 border-dashed border-lotus-300 bg-lotus-50 p-4">
                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handlePhotoUpload}
                                        className="w-full text-sm"
                                    />
                                    <p className="mt-2 text-xs text-gray-500">
                                        PNG, JPG or WEBP. Maximum size: 5 MB.
                                    </p>

                                    {form.photo && (
                                        <div className="mt-3">
                                            <img
                                                src={form.photo}
                                                alt="Complaint preview"
                                                className="max-h-48 rounded-lg border border-lotus-200 object-contain"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setForm({ ...form, photo: '' })}
                                                className="mt-2 flex items-center gap-1 text-sm text-red-600"
                                            >
                                                <Trash2 size={15} />
                                                Remove Photo
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 sm:col-span-2">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="rounded-lg border px-5 py-2.5 text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-lg bg-lotus-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                                >
                                    Submit Complaint
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {selectedComplaint && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-8 w-full max-w-xl rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Complaint Review</h2>
                                <p className="text-xs text-gray-400">
                                    Complaint #{selectedComplaint.id}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedComplaint(null)}
                                aria-label="Close"
                                className="rounded-lg p-2 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-3 text-sm">
                            <p><strong>Title:</strong> {selectedComplaint.title}</p>
                            <p><strong>Resident:</strong> {selectedComplaint.resident}</p>
                            <p><strong>Flat:</strong> {selectedComplaint.flat}</p>
                            <p><strong>Category:</strong> {selectedComplaint.category}</p>
                            <p><strong>Priority:</strong> {selectedComplaint.priority}</p>
                            <p><strong>Date:</strong> {selectedComplaint.date}</p>
                            <p><strong>Description:</strong> {selectedComplaint.description}</p>

                            {selectedComplaint.photo && (
                                <div>
                                    <p className="mb-2 font-medium">Complaint Photo</p>
                                    <img
                                        src={selectedComplaint.photo}
                                        alt="Complaint"
                                        className="max-h-64 rounded-lg border object-contain"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
                            <label className="block text-sm font-medium text-gray-600">
                                Assign Staff
                                <select
                                    value={selectedComplaint.assignedTo}
                                    onChange={e => updateComplaint(selectedComplaint.id, {
                                        assignedTo: e.target.value,
                                    })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3"
                                >
                                    <option value="Unassigned">Unassigned</option>
                                    {staffMembers.map(member => (
                                        <option key={member}>{member}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-600">
                                Complaint Status
                                <select
                                    value={selectedComplaint.status}
                                    onChange={e => updateComplaint(selectedComplaint.id, {
                                        status: e.target.value,
                                    })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3"
                                >
                                    <option>Open</option>
                                    <option>In Progress</option>
                                    <option>Resolved</option>
                                    <option>Rejected</option>
                                </select>
                            </label>

                            <label className="block text-sm font-medium text-gray-600">
                                Resolution Notes
                                <textarea
                                    rows="3"
                                    value={resolution}
                                    onChange={e => setResolution(e.target.value)}
                                    placeholder="Enter how the complaint was resolved..."
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <button
                                onClick={() => {
                                    updateComplaint(selectedComplaint.id, {
                                        resolution,
                                    });
                                    setSelectedComplaint(null);
                                }}
                                className="w-full rounded-lg bg-lotus-700 px-5 py-3 text-sm font-medium text-white hover:bg-lotus-800"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Complaints;
