
import { useState } from 'react';
import { Building2, MapPin, Phone, Mail, Hash, Pencil } from 'lucide-react';

function SocietyDetails() {
    const [isEditing, setIsEditing] = useState(false);

    const [society, setSociety] = useState({
        name: 'Green Valley Residency',
        registrationNumber: 'GJ/AHM/2024/001',
        address: 'Satellite Road, Ahmedabad',
        city: 'Ahmedabad',
        state: 'Gujarat',
        phone: '+91 98765 43210',
        email: 'greenvalley@example.com',
        totalFlats: '250',
        occupiedFlats: '220',
    });

    const handleChange = (e) => {
        setSociety({
            ...society,
            [e.target.name]: e.target.value,
        });
    };

    const handleSave = () => {
        setIsEditing(false);
        alert('Society details updated successfully!');
    };

    const fields = [
        { label: 'Society Name', name: 'name', icon: Building2 },
        { label: 'Registration Number', name: 'registrationNumber', icon: Hash },
        { label: 'Address', name: 'address', icon: MapPin },
        { label: 'City', name: 'city', icon: MapPin },
        { label: 'State', name: 'state', icon: MapPin },
        { label: 'Phone Number', name: 'phone', icon: Phone },
        { label: 'Email Address', name: 'email', icon: Mail },
        { label: 'Total Flats', name: 'totalFlats', icon: Building2 },
        { label: 'Occupied Flats', name: 'occupiedFlats', icon: Building2 },
    ];

    return (
        <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Society Details</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        View and manage your society information.
                    </p>
                </div>

                <button
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                >
                    <Pencil size={16} />
                    {isEditing ? 'Save Changes' : 'Edit Details'}
                </button>
            </div>

            <div className="rounded-xl border border-lotus-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-4 border-b border-gray-100 pb-5">
                    <div className="rounded-xl bg-lotus-100 p-4 text-lotus-700">
                        <Building2 size={30} />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">
                            {society.name}
                        </h2>
                        <p className="text-sm text-gray-500">Society Information</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {fields.map((field) => {
                        const Icon = field.icon;

                        return (
                            <div key={field.name}>
                                <label className="mb-2 block text-sm font-medium text-gray-600">
                                    {field.label}
                                </label>

                                <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-3">
                                    <Icon size={18} className="text-lotus-600" />

                                    {isEditing ? (
                                        <input
                                            name={field.name}
                                            value={society[field.name]}
                                            onChange={handleChange}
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
        </div>
    );
}

export default SocietyDetails;
