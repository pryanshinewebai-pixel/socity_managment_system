
import { useMemo, useState } from 'react';
import {
    Users,
    Plus,
    Search,
    Home,
    X,
    Pencil,
    Trash2,
    Phone,
    Mail,
    User,
    Building2,
    Layers,
    Eye,
    UserRound,
    ShieldCheck,
    House,
} from 'lucide-react';

const buildingOptions = [
    {
        id: 'A',
        name: 'Building A',
        wings: ['Wing A', 'Wing B'],
        floors: 10,
        flatsPerFloor: 5,
    },
    {
        id: 'B',
        name: 'Building B',
        wings: ['Wing A', 'Wing B'],
        floors: 8,
        flatsPerFloor: 4,
    },
];

const initialResidents = [
    {
        id: 1,
        name: 'Rahul Patel',
        building: 'Building A',
        wing: 'Wing A',
        flat: '101',
        phone: '9876543210',
        email: 'rahul@example.com',
        emergencyContact: '9876500001',
        type: 'Owner',
    },
    {
        id: 2,
        name: 'Neha Shah',
        building: 'Building A',
        wing: 'Wing A',
        flat: '102',
        phone: '9876543211',
        email: 'neha@example.com',
        emergencyContact: '9876500002',
        type: 'Tenant',
    },
    {
        id: 3,
        name: 'Amit Mehta',
        building: 'Building B',
        wing: 'Wing A',
        flat: '201',
        phone: '9876543212',
        email: 'amit@example.com',
        emergencyContact: '9876500003',
        type: 'Owner',
    },
];

const emptyForm = {
    name: '',
    building: 'Building A',
    wing: 'Wing A',
    flat: '',
    phone: '',
    email: '',
    emergencyContact: '',
    type: 'Owner',
};

function Residents() {
    const [residents, setResidents] = useState(initialResidents);
    const [activeTab, setActiveTab] = useState('residents');
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [viewResident, setViewResident] = useState(null);

    const [form, setForm] = useState(emptyForm);
    const [formError, setFormError] = useState('');

    const [allocationSearch, setAllocationSearch] = useState('');
    const [allocationFilter, setAllocationFilter] = useState('All');

    const selectedBuilding = buildingOptions.find(
        building => building.name === form.building
    );

    const availableWings = selectedBuilding?.wings || [];

    const filteredResidents = useMemo(() => {
        return residents.filter(resident => {
            const searchText = [
                resident.name,
                resident.flat,
                resident.phone,
                resident.email,
                resident.building,
                resident.wing,
            ].join(' ').toLowerCase();

            const matchesSearch = searchText.includes(search.toLowerCase());
            const matchesType =
                typeFilter === 'All' || resident.type === typeFilter;

            return matchesSearch && matchesType;
        });
    }, [residents, search, typeFilter]);

    const occupiedCount = new Set(
        residents.map(resident => getFlatKey(resident))
    ).size;

    const ownerCount = residents.filter(
        resident => resident.type === 'Owner'
    ).length;

    const tenantCount = residents.filter(
        resident => resident.type === 'Tenant'
    ).length;

    const totalFlatCapacity = buildingOptions.reduce(
        (total, building) =>
            total +
            building.wings.length *
            building.floors *
            building.flatsPerFloor,
        0
    );

    const vacantCount = Math.max(0, totalFlatCapacity - occupiedCount);

    function getFlatKey(resident) {
        return `${resident.building}|${resident.wing}|${resident.flat}`
            .toLowerCase();
    }

    const openAddForm = () => {
        setEditingId(null);
        setForm(emptyForm);
        setFormError('');
        setShowForm(true);
    };

    const openEditForm = resident => {
        setEditingId(resident.id);
        setForm({ ...resident });
        setFormError('');
        setShowForm(true);
    };

    const handleFormChange = e => {
        const { name, value } = e.target;

        setForm(previous => {
            const updated = { ...previous, [name]: value };

            if (name === 'building') {
                const building = buildingOptions.find(
                    item => item.name === value
                );
                updated.wing = building?.wings[0] || '';
            }

            return updated;
        });

        setFormError('');
    };

    const handleSaveResident = e => {
        e.preventDefault();

        const normalizedFlat = form.flat.trim();

        if (!normalizedFlat) {
            setFormError('Please enter a flat number.');
            return;
        }

        const duplicate = residents.some(resident =>
            resident.id !== editingId &&
            getFlatKey(resident) ===
            `${form.building}|${form.wing}|${normalizedFlat}`.toLowerCase()
        );

        if (duplicate) {
            setFormError(
                'This flat is already allocated. Please select another flat.'
            );
            return;
        }

        const residentData = {
            ...form,
            flat: normalizedFlat,
        };

        if (editingId) {
            setResidents(previous =>
                previous.map(resident =>
                    resident.id === editingId
                        ? { ...residentData, id: editingId }
                        : resident
                )
            );
        } else {
            setResidents(previous => [
                ...previous,
                { ...residentData, id: Date.now() },
            ]);
        }

        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);
        setFormError('');
    };

    const handleRemoveResident = resident => {
        const confirmed = window.confirm(
            `Remove ${resident.name} from the resident records?`
        );

        if (!confirmed) return;

        setResidents(previous =>
            previous.filter(item => item.id !== resident.id)
        );

        if (viewResident?.id === resident.id) {
            setViewResident(null);
        }
    };

    const allocationRows = buildingOptions.flatMap(building =>
        building.wings.flatMap(wing =>
            Array.from(
                { length: building.floors * building.flatsPerFloor },
                (_, index) => {
                    const floor = Math.floor(
                        index / building.flatsPerFloor
                    ) + 1;

                    const flatNumber =
                        `${floor}${String(
                            (index % building.flatsPerFloor) + 1
                        ).padStart(2, '0')}`;

                    const resident = residents.find(
                        item =>
                            item.building === building.name &&
                            item.wing === wing &&
                            item.flat === flatNumber
                    );

                    return {
                        id: `${building.name}-${wing}-${flatNumber}`,
                        building: building.name,
                        wing,
                        flat: flatNumber,
                        resident,
                    };
                }
            )
        )
    );

    const filteredAllocations = allocationRows.filter(row => {
        const text = [
            row.building,
            row.wing,
            row.flat,
            row.resident?.name || '',
        ].join(' ').toLowerCase();

        const matchesSearch = text.includes(
            allocationSearch.toLowerCase()
        );

        const isOccupied = Boolean(row.resident);

        const matchesStatus =
            allocationFilter === 'All' ||
            (allocationFilter === 'Occupied' && isOccupied) ||
            (allocationFilter === 'Vacant' && !isOccupied);

        return matchesSearch && matchesStatus;
    });

    const allocateFlat = row => {
        setForm({
            ...emptyForm,
            building: row.building,
            wing: row.wing,
            flat: row.flat,
        });
        setEditingId(null);
        setFormError('');
        setActiveTab('residents');
        setShowForm(true);
    };

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Residents & Flats
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage resident information and flat allocations.
                    </p>
                </div>

                <button
                    onClick={openAddForm}
                    className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                >
                    <Plus size={18} />
                    Add Resident
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Residents"
                    value={residents.length}
                    icon={Users}
                />
                <StatCard
                    title="Occupied Flats"
                    value={occupiedCount}
                    icon={House}
                />
                <StatCard
                    title="Vacant Flats"
                    value={vacantCount}
                    icon={Home}
                />
                <StatCard
                    title="Owners / Tenants"
                    value={`${ownerCount} / ${tenantCount}`}
                    icon={UserRound}
                />
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 rounded-xl border border-lotus-100 bg-white p-2 shadow-sm">
                <button
                    onClick={() => setActiveTab('residents')}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${activeTab === 'residents'
                            ? 'bg-lotus-700 text-white'
                            : 'text-gray-600 hover:bg-lotus-50'
                        }`}
                >
                    <Users size={17} />
                    Resident Details
                </button>

                <button
                    onClick={() => setActiveTab('allocation')}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${activeTab === 'allocation'
                            ? 'bg-lotus-700 text-white'
                            : 'text-gray-600 hover:bg-lotus-50'
                        }`}
                >
                    <Building2 size={17} />
                    Flat Allocation
                </button>
            </div>

            {/* Residents Section */}
            {activeTab === 'residents' && (
                <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">

                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className="font-semibold text-gray-900">
                            Resident Contact Details
                        </h2>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <div className="relative">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search residents..."
                                    className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-lotus-500 sm:w-64"
                                />
                            </div>

                            <select
                                value={typeFilter}
                                onChange={e => setTypeFilter(e.target.value)}
                                className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-lotus-500"
                            >
                                <option value="All">All Residents</option>
                                <option value="Owner">Owners</option>
                                <option value="Tenant">Tenants</option>
                            </select>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left text-sm">
                            <thead>
                                <tr className="border-b bg-lotus-50 text-gray-600">
                                    <th className="p-3">Resident</th>
                                    <th className="p-3">Flat Details</th>
                                    <th className="p-3">Contact</th>
                                    <th className="p-3">Type</th>
                                    <th className="p-3 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredResidents.map(resident => (
                                    <tr
                                        key={resident.id}
                                        className="border-b border-gray-100 hover:bg-lotus-50/40"
                                    >
                                        <td className="p-3">
                                            <p className="font-medium text-gray-800">
                                                {resident.name}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {resident.email || 'No email provided'}
                                            </p>
                                        </td>

                                        <td className="p-3">
                                            <p className="font-medium text-gray-800">
                                                {resident.flat}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {resident.building}, {resident.wing}
                                            </p>
                                        </td>

                                        <td className="p-3">
                                            <p className="text-gray-700">
                                                {resident.phone}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Emergency: {resident.emergencyContact || '—'}
                                            </p>
                                        </td>

                                        <td className="p-3">
                                            <span className="rounded-full bg-lotus-100 px-3 py-1 text-xs font-medium text-lotus-800">
                                                {resident.type}
                                            </span>
                                        </td>

                                        <td className="p-3">
                                            <div className="flex items-center justify-center gap-1">
                                                <ActionButton
                                                    title="View details"
                                                    onClick={() => setViewResident(resident)}
                                                >
                                                    <Eye size={17} />
                                                </ActionButton>

                                                <ActionButton
                                                    title="Edit resident"
                                                    onClick={() => openEditForm(resident)}
                                                >
                                                    <Pencil size={17} />
                                                </ActionButton>

                                                <ActionButton
                                                    title="Remove resident"
                                                    danger
                                                    onClick={() => handleRemoveResident(resident)}
                                                >
                                                    <Trash2 size={17} />
                                                </ActionButton>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredResidents.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">
                                            No residents found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Flat Allocation Section */}
            {activeTab === 'allocation' && (
                <div className="space-y-5">

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Flat Allocation Overview
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            View occupied and vacant flats and assign residents.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <StatusCard
                            title="Total Flat Capacity"
                            value={totalFlatCapacity}
                            color="gray"
                        />
                        <StatusCard
                            title="Occupied"
                            value={occupiedCount}
                            color="green"
                        />
                        <StatusCard
                            title="Vacant"
                            value={vacantCount}
                            color="orange"
                        />
                    </div>

                    <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="font-semibold text-gray-900">
                                Flat Directory
                            </h3>

                            <div className="flex flex-col gap-2 sm:flex-row">
                                <div className="relative">
                                    <Search
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />
                                    <input
                                        value={allocationSearch}
                                        onChange={e => setAllocationSearch(e.target.value)}
                                        placeholder="Search flat or resident..."
                                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-lotus-500 sm:w-64"
                                    />
                                </div>

                                <select
                                    value={allocationFilter}
                                    onChange={e => setAllocationFilter(e.target.value)}
                                    className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
                                >
                                    <option value="All">All Flats</option>
                                    <option value="Occupied">Occupied</option>
                                    <option value="Vacant">Vacant</option>
                                </select>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[700px] text-left text-sm">
                                <thead>
                                    <tr className="border-b bg-lotus-50 text-gray-600">
                                        <th className="p-3">Building</th>
                                        <th className="p-3">Wing</th>
                                        <th className="p-3">Flat Number</th>
                                        <th className="p-3">Resident</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredAllocations.map(row => (
                                        <tr key={row.id} className="border-b border-gray-100">
                                            <td className="p-3">{row.building}</td>
                                            <td className="p-3">{row.wing}</td>
                                            <td className="p-3 font-medium">{row.flat}</td>
                                            <td className="p-3">
                                                {row.resident?.name || '—'}
                                            </td>
                                            <td className="p-3">
                                                <span className={`rounded-full px-3 py-1 text-xs font-medium ${row.resident
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-orange-100 text-orange-700'
                                                    }`}>
                                                    {row.resident ? 'Occupied' : 'Vacant'}
                                                </span>
                                            </td>
                                            <td className="p-3">
                                                {row.resident ? (
                                                    <button
                                                        onClick={() => setViewResident(row.resident)}
                                                        className="text-sm font-medium text-lotus-700 hover:underline"
                                                    >
                                                        View
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => allocateFlat(row)}
                                                        className="text-sm font-medium text-lotus-700 hover:underline"
                                                    >
                                                        Allocate
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredAllocations.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="p-8 text-center text-gray-500">
                                                No flats found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Add / Edit Resident Modal */}
            {showForm && (
                <Modal
                    title={editingId ? 'Edit Resident' : 'Add New Resident'}
                    onClose={() => setShowForm(false)}
                >
                    <form onSubmit={handleSaveResident} className="space-y-4">

                        <FormField label="Resident Full Name">
                            <input
                                required
                                name="name"
                                value={form.name}
                                onChange={handleFormChange}
                                placeholder="Enter resident name"
                                className="form-input"
                            />
                        </FormField>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <FormField label="Building">
                                <select
                                    name="building"
                                    value={form.building}
                                    onChange={handleFormChange}
                                    className="form-input"
                                >
                                    {buildingOptions.map(building => (
                                        <option key={building.id} value={building.name}>
                                            {building.name}
                                        </option>
                                    ))}
                                </select>
                            </FormField>

                            <FormField label="Wing">
                                <select
                                    name="wing"
                                    value={form.wing}
                                    onChange={handleFormChange}
                                    className="form-input"
                                >
                                    {availableWings.map(wing => (
                                        <option key={wing} value={wing}>
                                            {wing}
                                        </option>
                                    ))}
                                </select>
                            </FormField>
                        </div>

                        <FormField label="Flat Number">
                            <input
                                required
                                name="flat"
                                value={form.flat}
                                onChange={handleFormChange}
                                placeholder="Example: 101"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Phone Number">
                            <input
                                required
                                name="phone"
                                type="tel"
                                pattern="[0-9]{10}"
                                value={form.phone}
                                onChange={handleFormChange}
                                placeholder="10-digit mobile number"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Email Address">
                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleFormChange}
                                placeholder="resident@example.com"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Emergency Contact Number">
                            <input
                                name="emergencyContact"
                                type="tel"
                                pattern="[0-9]{10}"
                                value={form.emergencyContact}
                                onChange={handleFormChange}
                                placeholder="Emergency contact number"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Resident Type">
                            <select
                                name="type"
                                value={form.type}
                                onChange={handleFormChange}
                                className="form-input"
                            >
                                <option value="Owner">Owner</option>
                                <option value="Tenant">Tenant</option>
                            </select>
                        </FormField>

                        {formError && (
                            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {formError}
                            </p>
                        )}

                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-lotus-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                            >
                                {editingId ? 'Save Changes' : 'Add Resident'}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* Resident Contact Details Modal */}
            {viewResident && (
                <Modal
                    title="Resident Contact Details"
                    onClose={() => setViewResident(null)}
                >
                    <div className="space-y-5">
                        <div className="flex items-center gap-3 rounded-xl bg-lotus-50 p-4">
                            <div className="rounded-full bg-lotus-100 p-3 text-lotus-700">
                                <User size={25} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">
                                    {viewResident.name}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {viewResident.type}
                                </p>
                            </div>
                        </div>

                        <DetailRow
                            icon={Building2}
                            label="Building"
                            value={viewResident.building}
                        />
                        <DetailRow
                            icon={Layers}
                            label="Wing"
                            value={viewResident.wing}
                        />
                        <DetailRow
                            icon={House}
                            label="Flat Number"
                            value={viewResident.flat}
                        />
                        <DetailRow
                            icon={Phone}
                            label="Phone Number"
                            value={viewResident.phone}
                        />
                        <DetailRow
                            icon={Mail}
                            label="Email Address"
                            value={viewResident.email || 'Not provided'}
                        />
                        <DetailRow
                            icon={ShieldCheck}
                            label="Emergency Contact"
                            value={viewResident.emergencyContact || 'Not provided'}
                        />

                        <button
                            onClick={() => {
                                setViewResident(null);
                                openEditForm(viewResident);
                            }}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-lotus-700 py-3 text-sm font-medium text-white hover:bg-lotus-800"
                        >
                            <Pencil size={16} />
                            Edit Resident
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function StatCard({ title, value, icon: Icon }) {
    return (
        <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>
                <div className="rounded-lg bg-lotus-100 p-2 text-lotus-700">
                    <Icon size={20} />
                </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}

function StatusCard({ title, value, color }) {
    const colors = {
        gray: 'bg-gray-100 text-gray-800',
        green: 'bg-green-100 text-green-700',
        orange: 'bg-orange-100 text-orange-700',
    };

    return (
        <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${colors[color]}`}>
                {title}
            </span>
        </div>
    );
}

function ActionButton({ children, onClick, title, danger = false }) {
    return (
        <button
            type="button"
            title={title}
            onClick={onClick}
            className={`rounded-lg p-2 transition ${danger
                    ? 'text-red-500 hover:bg-red-50'
                    : 'text-lotus-700 hover:bg-lotus-50'
                }`}
        >
            {children}
        </button>
    );
}

function FormField({ label, children }) {
    return (
        <label className="block space-y-1.5">
            <span className="text-sm font-medium text-gray-700">
                {label}
            </span>
            {children}
        </label>
    );
}

function DetailRow({ icon: Icon, label, value }) {
    return (
        <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
            <Icon size={18} className="shrink-0 text-lotus-700" />
            <div className="min-w-0">
                <p className="text-xs text-gray-500">{label}</p>
                <p className="break-words text-sm font-medium text-gray-800">
                    {value}
                </p>
            </div>
        </div>
    );
}

function Modal({ title, onClose, children }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
            <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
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

export default Residents;
