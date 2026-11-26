
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Building2,
    Users,
    CreditCard,
    Wallet,
    Settings,
} from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', path: '/super-admin/dashboard', icon: LayoutDashboard },
    { name: 'Societies', path: '/super-admin/societies', icon: Building2 },
    { name: 'Admins', path: '/super-admin/admins', icon: Users },
    { name: 'Subscriptions', path: '/super-admin/subscriptions', icon: CreditCard },
    { name: 'Payments', path: '/super-admin/payments', icon: Wallet },
    { name: 'Settings', path: '/super-admin/settings', icon: Settings },
];

function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-white border-r border-lotus-100 p-5">
            <h2 className="text-2xl font-bold text-lotus-700 mb-10">
                SocietyHub
            </h2>

            <nav className="space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive
                                    ? 'bg-lotus-100 text-lotus-800 font-semibold'
                                    : 'text-gray-600 hover:bg-lotus-50 hover:text-lotus-700'
                                }`
                            }
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
}

export default Sidebar;
