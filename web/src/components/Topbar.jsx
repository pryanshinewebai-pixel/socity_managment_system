
function Topbar() {
    return (
        <header className="flex h-20 items-center justify-between border-b border-primary-100 bg-white px-8">

            {/* Page Title */}
            <div>
                <h2 className="text-xl font-bold text-primary-900">
                    Super Admin Dashboard
                </h2>
                <p className="text-sm text-gray-500">
                    Welcome back! Manage your society platform.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-6">

                {/* Notification */}
                <button className="relative rounded-full p-2 text-gray-600 hover:bg-primary-50">
                    <span className="text-xl">🔔</span>
                    <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
                </button>

                {/* Profile */}
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 font-bold text-primary-800">
                        SA
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-gray-800">
                            Super Admin
                        </p>
                        <p className="text-xs text-gray-500">
                            Platform Owner
                        </p>
                    </div>
                </div>

            </div>
        </header>
    );
}

export default Topbar;
