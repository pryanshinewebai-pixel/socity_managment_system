
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import SocietyAdminSidebar from '../components/SocietyAdminSidebar';
import { Menu, X } from 'lucide-react';

function SocietyAdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-lotus-50">

            {/* Mobile menu button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="fixed left-4 top-4 z-50 rounded-lg bg-white p-2 shadow-md lg:hidden"
                aria-label="Toggle sidebar"
            >
                {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={`
                    fixed inset-y-0 left-0 z-40
                    transform transition-transform duration-300
                    lg:static lg:translate-x-0
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
                onClick={(event) => {
                    if (event.target.closest('a')) {
                        setSidebarOpen(false);
                    }
                }}
            >
                <SocietyAdminSidebar />
            </div>

            {/* Main content */}
            <div className="min-w-0 flex-1">

                {/* Header */}
                <header className="flex h-16 items-center justify-between border-b border-lotus-100 bg-white px-4 pl-16 sm:px-6 sm:pl-16">
                    <h2 className="text-sm font-semibold text-gray-800 sm:text-base">
                        Society Administration
                    </h2>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lotus-100 font-semibold text-lotus-800">
                        SA
                    </div>
                </header>

                {/* Page content */}
                <main className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default SocietyAdminLayout;
