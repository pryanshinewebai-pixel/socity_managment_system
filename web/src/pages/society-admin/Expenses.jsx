
import { useMemo, useState } from 'react';
import {
    Wallet,
    Clock,
    CheckCircle,
    FileWarning,
    Plus,
    Search,
    X,
    Eye,
    Filter,
    Download,
} from 'lucide-react';

const initialExpenses = [
    {
        id: 1,
        title: 'Lift Maintenance',
        category: 'Maintenance',
        vendor: 'Otis Elevator Services',
        amount: 18000,
        date: '2026-11-03',
        paymentMode: 'Bank Transfer',
        transactionId: 'TXN10021',
        invoice: 'INV-101',
        status: 'Approved',
        receipt: 'lift-invoice.pdf',
    },
    {
        id: 2,
        title: 'Security Staff Salary',
        category: 'Staff Salary',
        vendor: 'SecureGuard Agency',
        amount: 45000,
        date: '2026-11-05',
        paymentMode: 'Bank Transfer',
        transactionId: 'TXN10022',
        invoice: 'INV-102',
        status: 'Approved',
        receipt: '',
    },
    {
        id: 3,
        title: 'Water Tank Cleaning',
        category: 'Cleaning',
        vendor: 'Clean Water Services',
        amount: 8500,
        date: '2026-11-10',
        paymentMode: 'UPI',
        transactionId: 'UPI88921',
        invoice: 'INV-103',
        status: 'Pending',
        receipt: 'tank-cleaning.jpg',
    },
    {
        id: 4,
        title: 'Garden Maintenance',
        category: 'Gardening',
        vendor: 'Green Garden Solutions',
        amount: 6500,
        date: '2026-11-12',
        paymentMode: 'Cash',
        transactionId: '',
        invoice: 'INV-104',
        status: 'Pending',
        receipt: '',
    },
    {
        id: 5,
        title: 'Common Area Electricity',
        category: 'Utilities',
        vendor: 'Torrent Power',
        amount: 12500,
        date: '2026-11-15',
        paymentMode: 'Bank Transfer',
        transactionId: 'TXN10025',
        invoice: 'INV-105',
        status: 'Approved',
        receipt: 'electricity-bill.pdf',
    },
    {
        id: 6,
        title: 'Plumbing Repair',
        category: 'Repairs',
        vendor: 'QuickFix Plumbing',
        amount: 4200,
        date: '2026-11-18',
        paymentMode: 'UPI',
        transactionId: 'UPI88925',
        invoice: 'INV-106',
        status: 'Rejected',
        receipt: 'plumbing-bill.jpg',
    },
];

const emptyForm = {
    title: '',
    category: 'Maintenance',
    vendor: '',
    amount: '',
    date: '2026-11-27',
    paymentMode: 'Bank Transfer',
    transactionId: '',
    invoice: '',
    receipt: '',
    receiptImage: null,
    notes: '',
};

const categories = [
    'Maintenance',
    'Staff Salary',
    'Cleaning',
    'Gardening',
    'Utilities',
    'Repairs',
    'Security',
    'Other',
];

function Expenses() {
    const [expenses, setExpenses] = useState(initialExpenses);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [showForm, setShowForm] = useState(false);
    const [selectedExpense, setSelectedExpense] = useState(null);
    const [form, setForm] = useState(emptyForm);

    const totals = useMemo(() => {
        const approved = expenses
            .filter((item) => item.status === 'Approved')
            .reduce((sum, item) => sum + item.amount, 0);

        const pending = expenses
            .filter((item) => item.status === 'Pending')
            .reduce((sum, item) => sum + item.amount, 0);

        const missingReceipts = expenses.filter(
            (item) => !item.receipt
        ).length;

        return {
            total: expenses.reduce((sum, item) => sum + item.amount, 0),
            approved,
            pending,
            missingReceipts,
        };
    }, [expenses]);

    const formatCurrency = (amount) =>
        `₹${amount.toLocaleString('en-IN')}`;

    const handleReceiptUpload = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (file.type !== 'image/png') {
            alert('Please upload a PNG image only.');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5 MB.');
            e.target.value = '';
            return;
        }

        const reader = new FileReader();

        reader.onloadend = () => {
            setForm((previous) => ({
                ...previous,
                receipt: file.name,
                receiptImage: reader.result,
            }));
        };

        reader.readAsDataURL(file);
    };

    const filteredExpenses = expenses.filter((item) => {
        const matchesSearch = [
            item.title,
            item.vendor,
            item.category,
            item.invoice,
        ]
            .join(' ')
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === 'All' || item.status === statusFilter;

        const matchesCategory =
            categoryFilter === 'All' || item.category === categoryFilter;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const newExpense = {
            ...form,
            id: Date.now(),
            amount: Number(form.amount),
            status: 'Pending',
        };

        setExpenses((previous) => [newExpense, ...previous]);
        setForm(emptyForm);
        setShowForm(false);
    };

    const updateStatus = (id, status) => {
        setExpenses((previous) =>
            previous.map((item) =>
                item.id === id ? { ...item, status } : item
            )
        );

        setSelectedExpense(null);
    };

    const downloadReport = () => {
        const headers = [
            'Title',
            'Category',
            'Vendor',
            'Amount',
            'Date',
            'Payment Mode',
            'Transaction ID',
            'Invoice',
            'Status',
            'Receipt',
        ];

        const rows = filteredExpenses.map((item) => [
            item.title,
            item.category,
            item.vendor,
            item.amount,
            item.date,
            item.paymentMode,
            item.transactionId,
            item.invoice,
            item.status,
            item.receipt,
        ]);

        const csv = [headers, ...rows]
            .map((row) =>
                row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')
            )
            .join('\n');

        const blob = new Blob([csv], {
            type: 'text/csv;charset=utf-8;',
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'society-expenses-report.csv';
        link.click();
        URL.revokeObjectURL(url);
    };

    const statusStyle = {
        Approved: 'bg-green-100 text-green-700',
        Pending: 'bg-orange-100 text-orange-700',
        Rejected: 'bg-red-100 text-red-700',
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Expenses Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Track society spending, vendors, invoices and approvals.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={downloadReport}
                        className="flex items-center gap-2 rounded-lg border border-lotus-200 bg-white px-4 py-2.5 text-sm font-medium text-lotus-800"
                    >
                        <Download size={17} />
                        Export Report
                    </button>

                    <button
                        onClick={() => setShowForm(true)}
                        className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                    >
                        <Plus size={18} />
                        Add Expense
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    {
                        title: 'Total Recorded',
                        value: formatCurrency(totals.total),
                        icon: Wallet,
                        color: 'text-lotus-700',
                    },
                    {
                        title: 'Approved Expenses',
                        value: formatCurrency(totals.approved),
                        icon: CheckCircle,
                        color: 'text-green-600',
                    },
                    {
                        title: 'Awaiting Approval',
                        value: formatCurrency(totals.pending),
                        icon: Clock,
                        color: 'text-orange-500',
                    },
                    {
                        title: 'Missing Receipts',
                        value: totals.missingReceipts,
                        icon: FileWarning,
                        color: 'text-red-500',
                    },
                ].map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm"
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <p className="text-sm text-gray-500">{card.title}</p>
                                <Icon size={20} className={card.color} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {card.value}
                            </h2>
                        </div>
                    );
                })}
            </div>

            <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                    <div className="relative min-w-52 flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search expense, vendor or invoice..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Filter size={17} className="text-gray-400" />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 p-2.5 text-sm"
                        >
                            <option value="All">All Statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="Approved">Approved</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 p-2.5 text-sm"
                        >
                            <option value="All">All Categories</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left text-sm">
                        <thead>
                            <tr className="border-b bg-lotus-50 text-gray-600">
                                <th className="p-3">Expense</th>
                                <th className="p-3">Vendor</th>
                                <th className="p-3">Date</th>
                                <th className="p-3">Amount</th>
                                <th className="p-3">Payment</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredExpenses.map((item) => (
                                <tr key={item.id} className="border-b border-gray-100">
                                    <td className="p-3">
                                        <p className="font-medium text-gray-800">{item.title}</p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            {item.category} · {item.invoice || 'No invoice'}
                                        </p>
                                    </td>
                                    <td className="p-3">{item.vendor}</td>
                                    <td className="p-3">{item.date}</td>
                                    <td className="p-3 font-semibold">
                                        {formatCurrency(item.amount)}
                                    </td>
                                    <td className="p-3">{item.paymentMode}</td>
                                    <td className="p-3">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[item.status]}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <button
                                            onClick={() => setSelectedExpense(item)}
                                            className="flex items-center gap-1 font-medium text-lotus-700 hover:underline"
                                        >
                                            <Eye size={16} />
                                            Review
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredExpenses.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="p-8 text-center text-gray-500">
                                        No expenses match your filters.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="mt-4 text-xs text-gray-400">
                    Showing {filteredExpenses.length} of {expenses.length} expenses
                </p>
            </div>

            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-8 w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    Add New Expense
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    New expenses will be submitted for approval.
                                </p>
                            </div>
                            <button
                                onClick={() => setShowForm(false)}
                                aria-label="Close"
                                className="rounded-lg p-2 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                            <label className="text-sm font-medium text-gray-600">
                                Expense Title *
                                <input
                                    required
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    placeholder="e.g. Lift repair"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Category *
                                <select
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                >
                                    {categories.map((category) => (
                                        <option key={category}>{category}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Vendor / Payee *
                                <input
                                    required
                                    value={form.vendor}
                                    onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                                    placeholder="Vendor or service provider"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Amount (₹) *
                                <input
                                    required
                                    type="number"
                                    min="1"
                                    step="0.01"
                                    value={form.amount}
                                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                    placeholder="Enter amount"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Expense Date *
                                <input
                                    required
                                    type="date"
                                    value={form.date}
                                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Payment Method *
                                <select
                                    value={form.paymentMode}
                                    onChange={(e) => setForm({ ...form, paymentMode: e.target.value })}
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                >
                                    <option>Bank Transfer</option>
                                    <option>UPI</option>
                                    <option>Cheque</option>
                                    <option>Cash</option>
                                </select>
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Transaction Reference
                                <input
                                    value={form.transactionId}
                                    onChange={(e) => setForm({ ...form, transactionId: e.target.value })}
                                    placeholder="UPI / bank reference"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <label className="text-sm font-medium text-gray-600">
                                Invoice Number
                                <input
                                    value={form.invoice}
                                    onChange={(e) => setForm({ ...form, invoice: e.target.value })}
                                    placeholder="Vendor invoice number"
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <div className="sm:col-span-2">
                                <label className="text-sm font-medium text-gray-600">
                                    Upload Bill / Receipt Proof (PNG)
                                </label>

                                <div className="mt-2 rounded-xl border-2 border-dashed border-lotus-300 bg-lotus-50 p-5">
                                    <input
                                        type="file"
                                        accept="image/png"
                                        onChange={handleReceiptUpload}
                                        className="w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-lotus-700 file:px-4 file:py-2 file:font-medium file:text-white hover:file:bg-lotus-800"
                                    />

                                    <p className="mt-2 text-xs text-gray-500">
                                        Upload a PNG bill, invoice or payment receipt. Maximum size: 5 MB.
                                    </p>

                                    {form.receiptImage && (
                                        <div className="mt-4">
                                            <p className="mb-2 text-sm font-medium text-lotus-800">
                                                Uploaded Proof: {form.receipt}
                                            </p>

                                            <img
                                                src={form.receiptImage}
                                                alt="Bill proof preview"
                                                className="max-h-64 rounded-lg border border-lotus-200 bg-white object-contain"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setForm({
                                                        ...form,
                                                        receipt: '',
                                                        receiptImage: null,
                                                    })
                                                }
                                                className="mt-3 text-sm font-medium text-red-600 hover:underline"
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <label className="text-sm font-medium text-gray-600 sm:col-span-2">
                                Notes
                                <textarea
                                    rows="2"
                                    value={form.notes}
                                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                                    placeholder="Additional expense details..."
                                    className="mt-2 w-full rounded-lg border border-gray-200 p-3 font-normal"
                                />
                            </label>

                            <div className="flex justify-end gap-3 sm:col-span-2">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="rounded-lg border px-5 py-2.5 text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-lg bg-lotus-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                                >
                                    Submit for Approval
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {selectedExpense && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold">Expense Review</h2>
                            <button
                                onClick={() => setSelectedExpense(null)}
                                aria-label="Close"
                                className="rounded-lg p-2 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-3 text-sm">
                            <p><strong>Expense:</strong> {selectedExpense.title}</p>
                            <p><strong>Vendor:</strong> {selectedExpense.vendor}</p>
                            <p><strong>Category:</strong> {selectedExpense.category}</p>
                            <p><strong>Amount:</strong> {formatCurrency(selectedExpense.amount)}</p>
                            <p><strong>Date:</strong> {selectedExpense.date}</p>
                            <p><strong>Payment:</strong> {selectedExpense.paymentMode}</p>
                            <p><strong>Transaction:</strong> {selectedExpense.transactionId || 'Not provided'}</p>
                            <p><strong>Invoice:</strong> {selectedExpense.invoice || 'Not provided'}</p>
                            <div>
                                <p>
                                    <strong>Receipt:</strong>{' '}
                                    {selectedExpense.receipt || 'Missing receipt'}
                                </p>

                                {selectedExpense.receiptImage && (
                                    <div className="mt-3">
                                        <p className="mb-2 font-medium">Bill Proof Preview</p>
                                        <img
                                            src={selectedExpense.receiptImage}
                                            alt="Uploaded expense bill"
                                            className="max-h-72 rounded-lg border border-lotus-200 object-contain"
                                        />
                                    </div>
                                )}
                            </div>
                            <p><strong>Status:</strong> {selectedExpense.status}</p>
                        </div>

                        {selectedExpense.status === 'Pending' && (
                            <div className="mt-6 flex flex-wrap justify-end gap-3">
                                <button
                                    onClick={() => updateStatus(selectedExpense.id, 'Rejected')}
                                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => updateStatus(selectedExpense.id, 'Approved')}
                                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white"
                                >
                                    Approve Expense
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Expenses;
