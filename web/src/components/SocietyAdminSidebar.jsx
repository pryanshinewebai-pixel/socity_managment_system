
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Building2,
    Users,
    Receipt,
    Wallet,
    MessageSquare,
    ClipboardList,
    Bell,
    Settings,
    LogOut,
    CalendarDays,
    CalendarCheck,
    ReceiptText,
} from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Society Details', path: '/admin/society', icon: Building2 },
    { name: 'Residents & Flats', path: '/admin/residents', icon: Users },
    { name: 'Maintenance & Billing', path: '/admin/maintenance', icon: Receipt },
    { name: 'Expenses', path: '/admin/expenses', icon: Wallet },
    { name: 'Complaints', path: '/admin/complaints', icon: MessageSquare },
    { name: 'Visitors', path: '/admin/visitors', icon: ClipboardList },
    { name: 'Meeting & Polls', path: '/admin/meetings', icon: CalendarDays },
    { name: 'Notices', path: '/admin/notices', icon: Bell },
    { name: 'Facility Booking', path: '/admin/facility-booking', icon: CalendarCheck },
    { name: 'Account & Billing', path: '/admin/accounting-billing', icon: ReceiptText },];

function SocietyAdminSidebar() {
    return (
        <aside className="flex min-h-screen w-64 flex-col border-r border-lotus-100 bg-white">
            <div className="border-b border-lotus-100 px-6 py-6">
                <h1 className="text-2xl font-bold text-lotus-700">SocietyHub</h1>
                <p className="mt-1 text-xs text-gray-500">Society Admin Panel</p>
            </div>

            <nav className="flex-1 space-y-1 px-3 py-5">
                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Management
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            end={item.path === '/admin/dashboard'}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${isActive
                                    ? 'bg-lotus-100 text-lotus-800'
                                    : 'text-gray-600 hover:bg-lotus-50 hover:text-lotus-700'
                                }`
                            }
                        >
                            <Icon size={19} />
                            {item.name}
                        </NavLink>
                    );
                })}
            </nav>

            <div className="border-t border-lotus-100 p-3">
                <NavLink
                    to="/admin/settings"
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-600 hover:bg-lotus-50"
                >
                    <Settings size={19} />
                    Settings
                </NavLink>

                <NavLink
                    to="/admin/login"
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50"
                >
                    <LogOut size={19} />
                    Logout
                </NavLink>
            </div>
        </aside>
    );
}

export default SocietyAdminSidebar;
