
import { Building2, Users, Wallet, AlertCircle } from 'lucide-react';

const stats = [
    {
        title: 'Total Flats',
        value: '250',
        icon: Building2,
        description: 'Total registered flats',
    },
    {
        title: 'Total Residents',
        value: '680',
        icon: Users,
        description: 'Registered residents',
    },
    {
        title: 'Maintenance Collected',
        value: '₹2,45,000',
        icon: Wallet,
        description: 'This month',
    },
    {
        title: 'Pending Complaints',
        value: '12',
        icon: AlertCircle,
        description: 'Require attention',
    },
];

function Dashboard() {
    return (
        <div className="min-h-screen bg-lotus-50 p-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">
                    Society Dashboard
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Welcome back! Here's what's happening in your society.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <p className="text-sm font-medium text-gray-500">
                                    {item.title}
                                </p>
                                <div className="rounded-lg bg-lotus-100 p-2 text-lotus-700">
                                    <Icon size={20} />
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900">
                                {item.value}
                            </h2>

                            <p className="mt-2 text-xs text-gray-400">
                                {item.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Dashboard;
