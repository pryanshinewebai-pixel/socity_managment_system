
import { useState } from 'react';
import {
    Building2,
    MapPin,
    Phone,
    Mail,
    Hash,
    Pencil,
    House,
    CarFront,
    Landmark,
    Plus,
    Trash2,
    X,
    Layers,
    ChevronRight,
} from 'lucide-react';

const initialSociety = {
    name: 'Green Valley Residency',
    registrationNumber: 'GJ/AHM/2024/001',
    address: 'Satellite Road, Ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    phone: '+91 98765 43210',
    email: 'greenvalley@example.com',
    totalFlats: '250',
    occupiedFlats: '220',
};

const initialBuildings = [
    {
        id: 1,
        name: 'Building A',
        wings: [
            { id: 101, name: 'Wing A', floors: 10, flatsPerFloor: 5 },
            { id: 102, name: 'Wing B', floors: 10, flatsPerFloor: 5 },
        ],
    },
    {
        id: 2,
        name: 'Building B',
        wings: [
            { id: 201, name: 'Wing A', floors: 8, flatsPerFloor: 4 },
            { id: 202, name: 'Wing B', floors: 8, flatsPerFloor: 4 },
        ],
    },
];

const tabs = [
    { id: 'details', label: 'Society Details', icon: Building2 },
    { id: 'buildings', label: 'Buildings & Wings', icon: Layers },
    { id: 'flats', label: 'Flat Management', icon: House },
    { id: 'parking', label: 'Parking Allocation', icon: CarFront },
    { id: 'common', label: 'Common Areas', icon: Landmark },
];

function SocietyDetails() {
    const [activeTab, setActiveTab] = useState('details');

    const [society, setSociety] = useState(initialSociety);
    const [isEditing, setIsEditing] = useState(false);

    const [buildings, setBuildings] = useState(initialBuildings);

    const [showBuildingForm, setShowBuildingForm] = useState(false);
    const [showWingForm, setShowWingForm] = useState(false);
    const [selectedBuilding, setSelectedBuilding] = useState(null);

    const [buildingForm, setBuildingForm] = useState({
        name: '',
    });

    const [wingForm, setWingForm] = useState({
        name: '',
        floors: '',
        flatsPerFloor: '',
    });

    const [expandedBuilding, setExpandedBuilding] = useState(1);

    const handleSocietyChange = (e) => {
        setSociety({
            ...society,
            [e.target.name]: e.target.value,
        });
    };

    const handleSocietySave = () => {
        setIsEditing(false);
        alert('Society details updated successfully!');
    };

    const addBuilding = (e) => {
        e.preventDefault();

        const newBuilding = {
            id: Date.now(),
            name: buildingForm.name.trim(),
            wings: [],
        };

        setBuildings(prev => [...prev, newBuilding]);
        setExpandedBuilding(newBuilding.id);

        setBuildingForm({ name: '' });
        setShowBuildingForm(false);
    };

    const deleteBuilding = (buildingId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this building and its wings?'
        );

        if (!confirmed) return;

        setBuildings(prev =>
            prev.filter(building => building.id !== buildingId)
        );
    };

    const openWingForm = (building) => {
        setSelectedBuilding(building);
        setWingForm({
            name: '',
            floors: '',
            flatsPerFloor: '',
        });
        setShowWingForm(true);
    };

    const addWing = (e) => {
        e.preventDefault();

        const newWing = {
            id: Date.now(),
            name: wingForm.name.trim(),
            floors: Number(wingForm.floors),
            flatsPerFloor: Number(wingForm.flatsPerFloor),
        };

        setBuildings(prev =>
            prev.map(building =>
                building.id === selectedBuilding.id
                    ? {
                        ...building,
                        wings: [...building.wings, newWing],
                    }
                    : building
            )
        );

        setExpandedBuilding(selectedBuilding.id);
        setShowWingForm(false);
        setSelectedBuilding(null);
    };

    const deleteWing = (buildingId, wingId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this wing?'
        );

        if (!confirmed) return;

        setBuildings(prev =>
            prev.map(building =>
                building.id === buildingId
                    ? {
                        ...building,
                        wings: building.wings.filter(
                            wing => wing.id !== wingId
                        ),
                    }
                    : building
            )
        );
    };

    const totalWings = buildings.reduce(
        (total, building) => total + building.wings.length,
        0
    );

    const totalConfiguredFlats = buildings.reduce(
        (total, building) =>
            total +
            building.wings.reduce(
                (wingTotal, wing) =>
                    wingTotal + wing.floors * wing.flatsPerFloor,
                0
            ),
        0
    );

    const societyFields = [
        { label: 'Society Name', name: 'name', icon: Building2 },
        { label: 'Registration Number', name: 'registrationNumber', icon: Hash },
        { label: 'Address', name: 'address', icon: MapPin },
        { label: 'City', name: 'city', icon: MapPin },
        { label: 'State', name: 'state', icon: MapPin },
        { label: 'Phone Number', name: 'phone', icon: Phone },
        { label: 'Email Address', name: 'email', icon: Mail },
        { label: 'Total Flats', name: 'totalFlats', icon: Building2 },
        { label: 'Occupied Flats', name: 'occupiedFlats', icon: House },
    ];

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Society Management
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage society information, buildings, flats, parking and facilities.
                </p>
            </div>

            {/* Tabs */}
            <div className="overflow-x-auto rounded-xl border border-lotus-100 bg-white p-2 shadow-sm">
                <div className="flex min-w-max gap-2">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;

                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
                                        ? 'bg-lotus-700 text-white'
                                        : 'text-gray-600 hover:bg-lotus-50 hover:text-lotus-800'
                                    }`}
                            >
                                <Icon size={17} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Society Details */}
            {activeTab === 'details' && (
                <div className="rounded-xl border border-lotus-100 bg-white p-6 shadow-sm">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-lotus-100 p-4 text-lotus-700">
                                <Building2 size={30} />
                            </div>

                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    {society.name}
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Society Information
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() =>
                                isEditing ? handleSocietySave() : setIsEditing(true)
                            }
                            className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                        >
                            <Pencil size={16} />
                            {isEditing ? 'Save Changes' : 'Edit Details'}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {societyFields.map(field => {
                            const Icon = field.icon;

                            return (
                                <div key={field.name}>
                                    <label className="mb-2 block text-sm font-medium text-gray-600">
                                        {field.label}
                                    </label>

                                    <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-3">
                                        <Icon size={18} className="shrink-0 text-lotus-600" />

                                        {isEditing ? (
                                            <input
                                                name={field.name}
                                                value={society[field.name]}
                                                onChange={handleSocietyChange}
                                                className="w-full text-sm outline-none"
                                            />
                                        ) : (
                                            <span className="text-sm text-gray-800">
                                                {society[field.name]}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Buildings & Wings */}
            {activeTab === 'buildings' && (
                <div className="space-y-6">

                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900">
                                Building & Wing Management
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Organize buildings, wings, floors and flat capacity.
                            </p>
                        </div>

                        <button
                            onClick={() => setShowBuildingForm(true)}
                            className="flex items-center justify-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                        >
                            <Plus size={18} />
                            Add Building
                        </button>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <SummaryCard
                            title="Total Buildings"
                            value={buildings.length}
                            icon={Building2}
                        />
                        <SummaryCard
                            title="Total Wings"
                            value={totalWings}
                            icon={Layers}
                        />
                        <SummaryCard
                            title="Configured Flat Capacity"
                            value={totalConfiguredFlats}
                            icon={House}
                        />
                    </div>

                    {/* Buildings List */}
                    <div className="space-y-4">
                        {buildings.map((building, index) => {
                            const isExpanded = expandedBuilding === building.id;

                            const buildingFlatCount = building.wings.reduce(
                                (total, wing) =>
                                    total + wing.floors * wing.flatsPerFloor,
                                0
                            );

                            return (
                                <div
                                    key={building.id}
                                    className="overflow-hidden rounded-xl border border-lotus-100 bg-white shadow-sm"
                                >
                                    <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">

                                        <button
                                            onClick={() =>
                                                setExpandedBuilding(
                                                    isExpanded ? null : building.id
                                                )
                                            }
                                            className="flex min-w-0 flex-1 items-center gap-3 text-left"
                                        >
                                            <div className="rounded-lg bg-lotus-100 p-3 text-lotus-700">
                                                <Building2 size={22} />
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="font-semibold text-gray-900">
                                                    {building.name}
                                                </h3>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {building.wings.length} wings · {buildingFlatCount} configured flats
                                                </p>
                                            </div>

                                            <ChevronRight
                                                size={20}
                                                className={`ml-auto shrink-0 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''
                                                    }`}
                                            />
                                        </button>

                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => openWingForm(building)}
                                                className="flex items-center gap-2 rounded-lg border border-lotus-200 px-3 py-2 text-sm font-medium text-lotus-800 hover:bg-lotus-50"
                                            >
                                                <Plus size={16} />
                                                Add Wing
                                            </button>

                                            <button
                                                onClick={() => deleteBuilding(building.id)}
                                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                                title="Delete building"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    {isExpanded && (
                                        <div className="border-t border-gray-100 bg-gray-50/70 p-5">
                                            <div className="mb-4 flex items-center justify-between">
                                                <h4 className="text-sm font-semibold text-gray-700">
                                                    Wings in {building.name}
                                                </h4>
                                                <span className="text-xs text-gray-500">
                                                    {building.wings.length} wings
                                                </span>
                                            </div>

                                            {building.wings.length > 0 ? (
                                                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                                    {building.wings.map(wing => (
                                                        <div
                                                            key={wing.id}
                                                            className="rounded-lg border border-gray-200 bg-white p-4"
                                                        >
                                                            <div className="flex items-start justify-between">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="rounded-lg bg-lotus-50 p-2 text-lotus-700">
                                                                        <Layers size={19} />
                                                                    </div>

                                                                    <div>
                                                                        <h5 className="font-medium text-gray-800">
                                                                            {wing.name}
                                                                        </h5>
                                                                        <p className="mt-1 text-xs text-gray-500">
                                                                            {wing.floors} floors
                                                                        </p>
                                                                    </div>
                                                                </div>

                                                                <button
                                                                    onClick={() =>
                                                                        deleteWing(building.id, wing.id)
                                                                    }
                                                                    className="rounded-lg p-1.5 text-red-500 hover:bg-red-50"
                                                                    title="Delete wing"
                                                                >
                                                                    <Trash2 size={16} />
                                                                </button>
                                                            </div>

                                                            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                                                                <div>
                                                                    <p className="text-xs text-gray-500">
                                                                        Flats per floor
                                                                    </p>
                                                                    <p className="mt-1 font-semibold text-gray-800">
                                                                        {wing.flatsPerFloor}
                                                                    </p>
                                                                </div>

                                                                <div>
                                                                    <p className="text-xs text-gray-500">
                                                                        Total capacity
                                                                    </p>
                                                                    <p className="mt-1 font-semibold text-gray-800">
                                                                        {wing.floors * wing.flatsPerFloor}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-500">
                                                    No wings added yet. Use Add Wing to get started.
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {buildings.length === 0 && (
                            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                                <Building2 size={35} className="mx-auto text-gray-400" />
                                <h3 className="mt-3 font-semibold text-gray-800">
                                    No buildings added
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Add your first building to organize your society.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Future Modules */}
            {['flats', 'parking', 'common'].includes(activeTab) && (
                <div className="rounded-xl border border-lotus-100 bg-white p-10 text-center shadow-sm">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-lotus-100 text-lotus-700">
                        {activeTab === 'flats' && <House size={30} />}
                        {activeTab === 'parking' && <CarFront size={30} />}
                        {activeTab === 'common' && <Landmark size={30} />}
                    </div>

                    <h2 className="mt-4 text-xl font-semibold text-gray-900">
                        {activeTab === 'flats' && 'Flat Management'}
                        {activeTab === 'parking' && 'Parking Allocation'}
                        {activeTab === 'common' && 'Common Area Management'}
                    </h2>

                    <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                        This module will be implemented next. Your building and wing structure will be used to organize these records.
                    </p>
                    <span className="mt-4 inline-flex rounded-full bg-lotus-100 px-3 py-1 text-xs font-medium text-lotus-800">
                        Coming Next
                    </span>
                </div>
            )}

            {/* Add Building Modal */}
            {showBuildingForm && (
                <Modal
                    title="Add New Building"
                    onClose={() => setShowBuildingForm(false)}
                >
                    <form onSubmit={addBuilding} className="space-y-4">
                        <FormField label="Building Name">
                            <input
                                required
                                maxLength={50}
                                value={buildingForm.name}
                                onChange={e =>
                                    setBuildingForm({
                                        ...buildingForm,
                                        name: e.target.value,
                                    })
                                }
                                placeholder="Example: Building C"
                                className="form-input"
                            />
                        </FormField>

                        <div className="flex justify-end gap-3 pt-3">
                            <button
                                type="button"
                                onClick={() => setShowBuildingForm(false)}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-lotus-700 px-4 py-2 text-sm font-medium text-white hover:bg-lotus-800"
                            >
                                Add Building
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* Add Wing Modal */}
            {showWingForm && selectedBuilding && (
                <Modal
                    title={`Add Wing to ${selectedBuilding.name}`}
                    onClose={() => setShowWingForm(false)}
                >
                    <form onSubmit={addWing} className="space-y-4">
                        <FormField label="Wing Name">
                            <input
                                required
                                maxLength={50}
                                value={wingForm.name}
                                onChange={e =>
                                    setWingForm({
                                        ...wingForm,
                                        name: e.target.value,
                                    })
                                }
                                placeholder="Example: Wing C"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Number of Floors">
                            <input
                                required
                                type="number"
                                min="1"
                                max="100"
                                value={wingForm.floors}
                                onChange={e =>
                                    setWingForm({
                                        ...wingForm,
                                        floors: e.target.value,
                                    })
                                }
                                placeholder="Example: 10"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Flats Per Floor">
                            <input
                                required
                                type="number"
                                min="1"
                                max="100"
                                value={wingForm.flatsPerFloor}
                                onChange={e =>
                                    setWingForm({
                                        ...wingForm,
                                        flatsPerFloor: e.target.value,
                                    })
                                }
                                placeholder="Example: 5"
                                className="form-input"
                            />
                        </FormField>

                        <div className="rounded-lg bg-lotus-50 p-3">
                            <p className="text-xs text-gray-600">
                                Total configured flat capacity
                            </p>
                            <p className="mt-1 text-lg font-bold text-lotus-800">
                                {(Number(wingForm.floors) || 0) *
                                    (Number(wingForm.flatsPerFloor) || 0)} flats
                            </p>
                        </div>

                        <div className="flex justify-end gap-3 pt-3">
                            <button
                                type="button"
                                onClick={() => setShowWingForm(false)}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-lotus-700 px-4 py-2 text-sm font-medium text-white hover:bg-lotus-800"
                            >
                                Add Wing
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
}

function SummaryCard({ title, value, icon: Icon }) {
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

function FormField({ label, children }) {
    return (
        <label className="block space-y-1.5">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            {children}
        </label>
    );
}

function Modal({ title, onClose, children }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {title}
                    </h2>
                    <button
                        type="button"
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

export default SocietyDetails;
