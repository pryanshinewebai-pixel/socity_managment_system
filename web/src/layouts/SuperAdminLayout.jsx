
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

function SuperAdminLayout() {
    return (
        <div className="flex min-h-screen bg-primary-50">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Topbar */}
                <Topbar />

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default SuperAdminLayout;
