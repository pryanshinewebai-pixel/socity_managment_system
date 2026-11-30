
import { useState } from 'react';
import { Receipt, IndianRupee, Clock, Plus, Search, X } from 'lucide-react';

function Maintenance() {
    const [bills, setBills] = useState([
        { id: 1, flat: 'A-101', name: 'Rahul Patel', amount: 2500, status: 'Paid', month: 'November 2026' },
        { id: 2, flat: 'A-102', name: 'Neha Shah', amount: 2500, status: 'Pending', month: 'November 2026' },
        { id: 3, flat: 'B-201', name: 'Amit Mehta', amount: 3000, status: 'Paid', month: 'November 2026' },
        { id: 4, flat: 'B-202', name: 'Priya Desai', amount: 2500, status: 'Pending', month: 'November 2026' },
    ]);

    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        flat: '',
        name: '',
        amount: '',
        month: 'November 2026',
    });

    const totalAmount = bills.reduce((sum, bill) => sum + bill.amount, 0);
    const collected = bills
        .filter((bill) => bill.status === 'Paid')
        .reduce((sum, bill) => sum + bill.amount, 0);
    const pending = totalAmount - collected;

    const handleAddBill = (e) => {
        e.preventDefault();

        setBills([
            ...bills,
            {
                ...form,
                id: Date.now(),
                amount: Number(form.amount),
                status: 'Pending',
            },
        ]);

        setForm({
            flat: '',
            name: '',
            amount: '',
            month: 'November 2026',
        });

        setShowForm(false);
    };

    const handleStatusChange = (id) => {
        setBills((previous) =>
            previous.map((bill) =>
                bill.id === id
                    ? { ...bill, status: bill.status === 'Paid' ? 'Pending' : 'Paid' }
                    : bill
            )
        );
    };

    const filteredBills = bills.filter((bill) =>
        `${bill.name} ${bill.flat} ${bill.month}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const formatCurrency = (amount) =>
        `₹${amount.toLocaleString('en-IN')}`;

    return (
        <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Maintenance & Billing
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage monthly maintenance bills and collections.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                >
                    <Plus size={18} />
                    Create Bill
                </button>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-lotus-100 bg-white p-5">
                    <Receipt className="mb-3 text-lotus-700" />
                    <p className="text-sm text-gray-500">Total Bills</p>
                    <h2 className="mt-1 text-2xl font-bold">{bills.length}</h2>
                </div>

                <div className="rounded-xl border border-lotus-100 bg-white p-5">
                    <IndianRupee className="mb-3 text-green-600" />
                    <p className="text-sm text-gray-500">Amount Collected</p>
                    <h2 className="mt-1 text-2xl font-bold">{formatCurrency(collected)}</h2>
                </div>

                <div className="rounded-xl border border-lotus-100 bg-white p-5">
                    <Clock className="mb-3 text-orange-500" />
                    <p className="text-sm text-gray-500">Pending Amount</p>
                    <h2 className="mt-1 text-2xl font-bold">{formatCurrency(pending)}</h2>
                </div>
            </div>

            <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                <div className="relative mb-5 max-w-sm">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search resident or flat..."
                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b bg-lotus-50 text-gray-600">
                                <th className="p-3">Flat</th>
                                <th className="p-3">Resident</th>
                                <th className="p-3">Month</th>
                                <th className="p-3">Amount</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredBills.map((bill) => (
                                <tr key={bill.id} className="border-b border-gray-100">
                                    <td className="p-3 font-medium">{bill.flat}</td>
                                    <td className="p-3">{bill.name}</td>
                                    <td className="p-3">{bill.month}</td>
                                    <td className="p-3 font-medium">{formatCurrency(bill.amount)}</td>
                                    <td className="p-3">
                                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${bill.status === 'Paid'
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {bill.status}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => handleStatusChange(bill.id)}
                                            className="text-xs font-medium text-lotus-700 hover:underline"
                                        >
                                            Mark as {bill.status === 'Paid' ? 'Pending' : 'Paid'}
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredBills.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="p-6 text-center text-gray-500">
                                        No bills found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold">Create Maintenance Bill</h2>
                            <button onClick={() => setShowForm(false)} aria-label="Close">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleAddBill} className="space-y-4">
                            <input
                                required
                                placeholder="Flat number (e.g. A-103)"
                                value={form.flat}
                                onChange={(e) => setForm({ ...form, flat: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            />

                            <input
                                required
                                placeholder="Resident name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            />

                            <input
                                required
                                type="number"
                                min="1"
                                placeholder="Maintenance amount"
                                value={form.amount}
                                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            />

                            <input
                                required
                                placeholder="Billing month"
                                value={form.month}
                                onChange={(e) => setForm({ ...form, month: e.target.value })}
                                className="w-full rounded-lg border p-3 text-sm"
                            />

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-lotus-700 py-3 font-medium text-white hover:bg-lotus-800"
                            >
                                Create Bill
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Maintenance;
