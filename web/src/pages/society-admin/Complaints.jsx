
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
    UserRound,
    CalendarDays,
    ClipboardList,
    History,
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
        images: [],
        resolution: '',
        history: [
            { status: 'Open', note: 'Complaint registered', date: '2026-11-25' },
            { status: 'In Progress', note: 'Work started', date: '2026-11-25' },
        ],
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
        images: [],
        resolution: '',
        history: [
            { status: 'Open', note: 'Complaint registered', date: '2026-11-26' },
        ],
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
        images: [],
        resolution: 'Replaced the damaged lights.',
        history: [
            { status: 'Open', note: 'Complaint registered', date: '2026-11-20' },
            { status: 'Resolved', note: 'Replaced the damaged lights.', date: '2026-11-21' },
        ],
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
    'Water Supply',
    'Other',
];

const staffMembers = [
    'Maintenance Team',
    'Ramesh - Plumber',
    'Electrical Team',
    'Housekeeping Team',
    'Security Team',
];

const statuses = [
    'Open',
    'Assigned',
    'In Progress',
    'Resolved',
    'Closed',
    'Rejected',
];

const priorities = ['Low', 'Medium', 'High', 'Emergency'];

const emptyForm = {
    title: '',
    resident: '',
    flat: '',
    category: 'Plumbing',
    priority: 'Medium',
    description: '',
    assignedTo: '',
    images: [],
};

const today = () => new Date().toISOString().slice(0, 10);

const formatDate = (date) => {
    if (!date) return '-';

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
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
        open: complaints.filter(item =>
            ['Open', 'Assigned'].includes(item.status)
        ).length,
        progress: complaints.filter(item =>
            item.status === 'In Progress'
        ).length,
        resolved: complaints.filter(item =>
            ['Resolved', 'Closed'].includes(item.status)
        ).length,
    }), [complaints]);

    const filteredComplaints = complaints.filter(item => {
        const searchText = [
            item.title,
            item.resident,
            item.flat,
            item.category,
            item.assignedTo,
        ].join(' ').toLowerCase();

        return (
            searchText.includes(search.toLowerCase()) &&
            (statusFilter === 'All' || item.status === statusFilter) &&
            (priorityFilter === 'All' || item.priority === priorityFilter)
        );
    });

    const statusStyle = {
        Open: 'bg-blue-100 text-blue-700',
        Assigned: 'bg-purple-100 text-purple-700',
        'In Progress': 'bg-orange-100 text-orange-700',
        Resolved: 'bg-green-100 text-green-700',
        Closed: 'bg-gray-200 text-gray-700',
        Rejected: 'bg-red-100 text-red-700',
    };

    const priorityStyle = {
        Low: 'bg-gray-100 text-gray-700',
        Medium: 'bg-blue-100 text-blue-700',
        High: 'bg-orange-100 text-orange-700',
        Emergency: 'bg-red-100 text-red-700',
    };

    const readImages = (files) => {
        const selectedFiles = Array.from(files);

        if (selectedFiles.length + form.images.length > 5) {
            alert('You can upload a maximum of 5 images.');
            return;
        }

        const validFiles = selectedFiles.filter(file => {
            const validType = [
                'image/png',
                'image/jpeg',
                'image/webp',
            ].includes(file.type);

            if (!validType) {
                alert(`${file.name}: Please select PNG, JPG or WEBP images.`);
                return false;
            }

            if (file.size > 5 * 1024 * 1024) {
                alert(`${file.name}: Image size must be less than 5 MB.`);
                return false;
            }

            return true;
        });

        validFiles.forEach(file => {
            const reader = new FileReader();

            reader.onloadend = () => {
                setForm(previous => ({
                    ...previous,
                    images: [...previous.images, reader.result],
                }));
            };

            reader.readAsDataURL(file);
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newComplaint = {
            ...form,
            id: Date.now(),
            status: form.assignedTo ? 'Assigned' : 'Open',
            assignedTo: form.assignedTo || 'Unassigned',
            date: today(),
            resolution: '',
            history: [
                {
                    status: form.assignedTo ? 'Assigned' : 'Open',
                    note: 'Complaint registered',
                    date: today(),
                },
            ],
        };

        setComplaints(previous => [newComplaint, ...previous]);
        setForm(emptyForm);
        setShowForm(false);
    };

    const updateComplaint = (id, updates, historyNote = '') => {
        setComplaints(previous =>
            previous.map(item => {
                if (item.id !== id) return item;

                const updated = { ...item, ...updates };

                if (historyNote) {
                    updated.history = [
                        ...(item.history || []),
                        {
                            status: updates.status || item.status,
                            note: historyNote,
                            date: today(),
                        },
                    ];
                }

                return updated;
            })
        );

        setSelectedComplaint(previous => {
            if (!previous || previous.id !== id) return previous;

            const updated = { ...previous, ...updates };

            if (historyNote) {
                updated.history = [
                    ...(previous.history || []),
                    {
                        status: updates.status || previous.status,
                        note: historyNote,
                        date: today(),
                    },
                ];
            }

            return updated;
        });
    };

    const handleStatusChange = (newStatus) => {
        if (!selectedComplaint || newStatus === selectedComplaint.status) return;

        updateComplaint(
            selectedComplaint.id,
            { status: newStatus },
            `Status changed to ${newStatus}`
        );
    };

    const handleStaffChange = (newStaff) => {
        if (!selectedComplaint || newStaff === selectedComplaint.assignedTo) return;

        const newStatus = newStaff !== 'Unassigned'
            && selectedComplaint.status === 'Open'
            ? 'Assigned'
            : selectedComplaint.status;

        updateComplaint(
            selectedComplaint.id,
            {
                assignedTo: newStaff,
                status: newStatus,
            },
            newStaff === 'Unassigned'
                ? 'Staff assignment removed'
                : `Assigned to ${newStaff}`
        );
    };

    const handleResolutionSave = () => {
        if (!selectedComplaint) return;

        updateComplaint(
            selectedComplaint.id,
            { resolution },
            'Resolution notes updated'
        );
    };

    const removeFormImage = (index) => {
        setForm(previous => ({
            ...previous,
            images: previous.images.filter((_, i) => i !== index),
        }));
    };

    const openReview = (complaint) => {
        setSelectedComplaint(complaint);
        setResolution(complaint.resolution || '');
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Complaints Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Register, assign and track resident complaints.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                >
                    <Plus size={18} />
                    Register Complaint
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    {
                        title: 'Total Complaints',
                        value: totals.total,
                        icon: MessageSquareWarning,
                    },
                    {
                        title: 'Open / Assigned',
                        value: totals.open,
                        icon: AlertTriangle,
                    },
                    {
                        title: 'In Progress',
                        value: totals.progress,
                        icon: Clock,
                    },
                    {
                        title: 'Resolved / Closed',
                        value: totals.resolved,
                        icon: CheckCircle,
                    },
                ].map(card => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <p className="text-sm text-gray-500">
                                    {card.title}
                                </p>
                                <Icon size={20} className="text-lotus-700" />
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900">
                                {card.value}
                            </h2>
                        </div>
                    );
                })}
            </div>

            {/* Complaint List */}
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
                            placeholder="Search complaint, resident, flat or staff..."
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
                            {statuses.map(status => (
                                <option key={status}>{status}</option>
                            ))}
                        </select>

                        <select
                            value={priorityFilter}
                            onChange={e => setPriorityFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 p-2.5 text-sm"
                        >
                            <option value="All">All Priorities</option>
                            {priorities.map(priority => (
                                <option key={priority}>{priority}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1050px] text-left text-sm">
                        <thead>
                            <tr className="border-b bg-lotus-50 text-gray-600">
                                <th className="p-3">Complaint</th>
                                <th className="p-3">Resident</th>
                                <th className="p-3">Category</th>
                                <th className="p-3">Priority</th>
                                <th className="p-3">Assigned To</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Images</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredComplaints.map(item => (
                                <tr
                                    key={item.id}
                                    className="border-b border-gray-100 hover:bg-lotus-50/50"
                                >
                                    <td className="p-3">
                                        <p className="font-medium text-gray-800">
                                            {item.title}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            #{item.id} · {formatDate(item.date)}
                                        </p>
                                    </td>

                                    <td className="p-3">
                                        {item.resident}
                                        <p className="text-xs text-gray-400">
                                            {item.flat}
                                        </p>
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
                                        <span className="flex items-center gap-1 text-gray-600">
                                            <ImagePlus size={15} />
                                            {item.images?.length || 0}
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        <button
                                            onClick={() => openReview(item)}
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
                                    <td
                                        colSpan="8"
                                        className="p-8 text-center text-gray-500"
                                    >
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

            {/* Register Complaint Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-8 w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">

                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    Register New Complaint
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Enter complaint details and upload supporting images.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                aria-label="Close"
                                className="rounded-lg p-2 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="grid gap-4 sm:grid-cols-2"
                        >
                            <label className="text-sm font-medium text-gray-600">
                                Complaint Title *
                                <input
                                    required
                                    value={form.title}
                                    onChange={e => setForm({
                                        ...form,
                                        title: e.target.value,
                                    })}
                                    placeholder="e.g. Lift repair required"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Resident Name *
                                <input
                                    required
                                    value={form.resident}
                                    onChange={e => setForm({
                                        ...form,
                                        resident: e.target.value,
                                    })}
                                    placeholder="Resident name"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Flat Number *
                                <input
                                    required
                                    value={form.flat}
                                    onChange={e => setForm({
                                        ...form,
                                        flat: e.target.value,
                                    })}
                                    placeholder="e.g. A-101"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Category *
                                <select
                                    value={form.category}
                                    onChange={e => setForm({
                                        ...form,
                                        category: e.target.value,
                                    })}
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
                                    onChange={e => setForm({
                                        ...form,
                                        priority: e.target.value,
                                    })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                >
                                    {priorities.map(priority => (
                                        <option key={priority}>{priority}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Assign Staff
                                <select
                                    value={form.assignedTo}
                                    onChange={e => setForm({
                                        ...form,
                                        assignedTo: e.target.value,
                                    })}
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
                                    onChange={e => setForm({
                                        ...form,
                                        description: e.target.value,
                                    })}
                                    placeholder="Describe the issue..."
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            {/* Multiple Image Upload */}
                            <div className="sm:col-span-2">
                                <label className="text-sm font-medium text-gray-600">
                                    Upload Complaint Images
                                </label>

                                <div className="mt-2 rounded-xl border-2 border-dashed border-lotus-300 bg-lotus-50 p-4">
                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        multiple
                                        onChange={e => {
                                            readImages(e.target.files);
                                            e.target.value = '';
                                        }}
                                        className="w-full text-sm"
                                    />

                                    <p className="mt-2 text-xs text-gray-500">
                                        PNG, JPG or WEBP. Maximum 5 images, 5 MB each.
                                    </p>

                                    {form.images.length > 0 && (
                                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                            {form.images.map((photo, index) => (
                                                <div
                                                    key={index}
                                                    className="relative"
                                                >
                                                    <img
                                                        src={photo}
                                                        alt={`Complaint ${index + 1}`}
                                                        className="h-28 w-full rounded-lg border border-lotus-200 object-cover"
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() => removeFormImage(index)}
                                                        className="absolute right-2 top-2 rounded-full bg-white p-1 text-red-600 shadow"
                                                        aria-label="Remove image"
                                                    >
                                                        <Trash2 size={15} />
                                                    </button>
                                                </div>
                                            ))}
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

            {/* Complaint Review Modal */}
            {selectedComplaint && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-8 w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">

                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    Complaint Details
                                </h2>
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

                        {/* Complaint Information */}
                        <div className="space-y-4 text-sm">

                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-lg bg-lotus-50 p-3">
                                    <p className="text-xs text-gray-500">Complaint Title</p>
                                    <p className="mt-1 font-semibold text-gray-800">
                                        {selectedComplaint.title}
                                    </p>
                                </div>

                                <div className="rounded-lg bg-lotus-50 p-3">
                                    <p className="text-xs text-gray-500">Resident</p>
                                    <p className="mt-1 font-semibold text-gray-800">
                                        {selectedComplaint.resident}
                                    </p>
                                </div>

                                <div className="rounded-lg bg-lotus-50 p-3">
                                    <p className="text-xs text-gray-500">Flat Number</p>
                                    <p className="mt-1 font-semibold text-gray-800">
                                        {selectedComplaint.flat}
                                    </p>
                                </div>

                                <div className="rounded-lg bg-lotus-50 p-3">
                                    <p className="text-xs text-gray-500">Category</p>
                                    <p className="mt-1 font-semibold text-gray-800">
                                        {selectedComplaint.category}
                                    </p>
                                </div>

                                <div className="rounded-lg bg-lotus-50 p-3">
                                    <p className="text-xs text-gray-500">Registered Date</p>
                                    <p className="mt-1 font-semibold text-gray-800">
                                        {formatDate(selectedComplaint.date)}
                                    </p>
                                </div>

                                <div className="rounded-lg bg-lotus-50 p-3">
                                    <p className="text-xs text-gray-500">Current Priority</p>
                                    <span className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium ${priorityStyle[selectedComplaint.priority]}`}>
                                        {selectedComplaint.priority}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <p className="font-semibold text-gray-700">
                                    Description
                                </p>
                                <p className="mt-1 leading-6 text-gray-600">
                                    {selectedComplaint.description}
                                </p>
                            </div>

                            {/* Complaint Images */}
                            {selectedComplaint.images?.length > 0 && (
                                <div>
                                    <p className="mb-2 font-semibold text-gray-700">
                                        Complaint Images
                                    </p>

                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                        {selectedComplaint.images.map((photo, index) => (
                                            <img
                                                key={index}
                                                src={photo}
                                                alt={`Complaint image ${index + 1}`}
                                                className="h-32 w-full rounded-lg border border-lotus-200 object-cover"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Assignment, Priority and Status */}
                        <div className="mt-5 space-y-4 border-t border-gray-100 pt-4">

                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="block text-sm font-medium text-gray-600">
                                    <span className="flex items-center gap-2">
                                        <UserRound size={16} />
                                        Assign Staff
                                    </span>

                                    <select
                                        value={selectedComplaint.assignedTo}
                                        onChange={e => handleStaffChange(e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-gray-200 p-3"
                                    >
                                        <option value="Unassigned">Unassigned</option>
                                        {staffMembers.map(member => (
                                            <option key={member}>{member}</option>
                                        ))}
                                    </select>
                                </label>

                                <label className="block text-sm font-medium text-gray-600">
                                    Priority
                                    <select
                                        value={selectedComplaint.priority}
                                        onChange={e => updateComplaint(
                                            selectedComplaint.id,
                                            { priority: e.target.value },
                                            `Priority changed to ${e.target.value}`
                                        )}
                                        className="mt-2 w-full rounded-lg border border-gray-200 p-3"
                                    >
                                        {priorities.map(priority => (
                                            <option key={priority}>{priority}</option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <label className="block text-sm font-medium text-gray-600">
                                <span className="flex items-center gap-2">
                                    <ClipboardList size={16} />
                                    Complaint Status
                                </span>

                                <select
                                    value={selectedComplaint.status}
                                    onChange={e => handleStatusChange(e.target.value)}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3"
                                >
                                    {statuses.map(status => (
                                        <option key={status}>{status}</option>
                                    ))}
                                </select>
                            </label>

                            {/* Resolution Notes */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600">
                                    Resolution Notes
                                </label>

                                <textarea
                                    rows="3"
                                    value={resolution}
                                    onChange={e => setResolution(e.target.value)}
                                    placeholder="Describe the work completed or resolution..."
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />

                                <button
                                    onClick={handleResolutionSave}
                                    className="mt-2 rounded-lg bg-lotus-700 px-4 py-2 text-sm font-medium text-white hover:bg-lotus-800"
                                >
                                    Save Resolution Notes
                                </button>

                                {selectedComplaint.resolution && (
                                    <div className="mt-3 rounded-lg border border-green-200 bg-green-50 p-3">
                                        <p className="text-xs font-semibold text-green-700">
                                            Saved Resolution
                                        </p>
                                        <p className="mt-1 text-sm text-gray-700">
                                            {selectedComplaint.resolution}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Status History */}
                            <div className="border-t border-gray-100 pt-4">
                                <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                                    <History size={17} />
                                    Complaint History
                                </h3>

                                <div className="space-y-3">
                                    {(selectedComplaint.history || []).map((entry, index) => (
                                        <div
                                            key={index}
                                            className="flex gap-3"
                                        >
                                            <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lotus-100 text-lotus-700">
                                                <CalendarDays size={15} />
                                            </div>

                                            <div className="flex-1 border-b border-gray-100 pb-3">
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <span className="text-sm font-medium text-gray-800">
                                                        {entry.status}
                                                    </span>
                                                    <span className="text-xs text-gray-400">
                                                        {formatDate(entry.date)}
                                                    </span>
                                                </div>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {entry.note}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 flex justify-end">
                            <button
                                onClick={() => setSelectedComplaint(null)}
                                className="rounded-lg border px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Complaints;
