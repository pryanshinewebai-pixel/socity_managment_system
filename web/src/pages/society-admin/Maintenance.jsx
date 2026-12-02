
import { useMemo, useState } from 'react';
import {
    Receipt, IndianRupee, Clock, Plus, Search, X,
    Settings, Wallet, History, AlertTriangle, Printer,
    FileText, CheckCircle2, CalendarDays, Users,
    Download, Eye, CreditCard, Trash2
} from 'lucide-react';

const initialBills = [
    {
        id: 1, flat: 'A-101', name: 'Rahul Patel',
        month: 'November 2026', base: 2000, additional: 500,
        penalty: 0, paidAmount: 2500, dueDate: '2026-11-10',
        status: 'Paid', createdAt: '2026-11-01',
    },
    {
        id: 2, flat: 'A-102', name: 'Neha Shah',
        month: 'November 2026', base: 2000, additional: 500,
        penalty: 0, paidAmount: 0, dueDate: '2026-11-10',
        status: 'Pending', createdAt: '2026-11-01',
    },
    {
        id: 3, flat: 'B-201', name: 'Amit Mehta',
        month: 'November 2026', base: 2500, additional: 500,
        penalty: 0, paidAmount: 3000, dueDate: '2026-11-10',
        status: 'Paid', createdAt: '2026-11-01',
    },
    {
        id: 4, flat: 'B-202', name: 'Priya Desai',
        month: 'November 2026', base: 2000, additional: 500,
        penalty: 0, paidAmount: 0, dueDate: '2026-11-10',
        status: 'Pending', createdAt: '2026-11-01',
    },
];

const initialCharges = {
    maintenance: 2000,
    parking: 500,
    water: 300,
    sinkingFund: 200,
    other: 0,
    otherLabel: 'Other Charges',
    penaltyType: 'fixed',
    penaltyValue: 100,
};

const initialResidents = [
    { flat: 'A-101', name: 'Rahul Patel' },
    { flat: 'A-102', name: 'Neha Shah' },
    { flat: 'B-201', name: 'Amit Mehta' },
    { flat: 'B-202', name: 'Priya Desai' },
];

const emptyBillForm = {
    flat: '',
    name: '',
    month: 'December 2026',
    dueDate: '2026-12-10',
    base: '2000',
    additional: '0',
};

const emptyPaymentForm = {
    amount: '',
    method: 'UPI',
    transactionId: '',
    date: new Date().toISOString().slice(0, 10),
};

const currency = amount =>
    `₹${Number(amount || 0).toLocaleString('en-IN', {
        maximumFractionDigits: 2,
    })}`;

const formatDate = date => {
    if (!date) return '—';
    return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
};

const getMonthName = value => {
    if (!value) return '';
    const [year, month] = value.split('-');
    return new Date(Number(year), Number(month) - 1, 1)
        .toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
};

function Maintenance() {
    const [bills, setBills] = useState(initialBills);
    const [charges, setCharges] = useState(initialCharges);
    const [payments, setPayments] = useState([]);

    const [activeTab, setActiveTab] = useState('bills');
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [monthFilter, setMonthFilter] = useState('All');

    const [showBillForm, setShowBillForm] = useState(false);
    const [showPaymentForm, setShowPaymentForm] = useState(false);
    const [showChargeSettings, setShowChargeSettings] = useState(false);
    const [showReceipt, setShowReceipt] = useState(null);
    const [selectedBill, setSelectedBill] = useState(null);

    const [billForm, setBillForm] = useState(emptyBillForm);
    const [paymentForm, setPaymentForm] = useState(emptyPaymentForm);
    const [chargeForm, setChargeForm] = useState(initialCharges);
    const [billError, setBillError] = useState('');
    const [paymentError, setPaymentError] = useState('');

    const today = new Date().toISOString().slice(0, 10);

    const getPenalty = bill => {
        if (bill.dueDate >= today) return 0;

        const outstandingBeforePenalty = Math.max(
            0,
            bill.base + bill.additional - bill.paidAmount
        );

        if (outstandingBeforePenalty === 0) return 0;

        return charges.penaltyType === 'percentage'
            ? Math.round(
                (bill.base + bill.additional) *
                charges.penaltyValue / 100
            )
            : Number(charges.penaltyValue);
    };

    const getBillTotal = bill =>
        bill.base + bill.additional + getPenalty(bill);

    const getOutstanding = bill =>
        Math.max(0, getBillTotal(bill) - bill.paidAmount);

    const getStatus = bill => {
        const outstanding = getOutstanding(bill);

        if (outstanding <= 0) return 'Paid';
        if (bill.paidAmount > 0) return 'Partial';
        if (bill.dueDate < today) return 'Overdue';

        return 'Unpaid';
    };

    const enrichedBills = useMemo(() => {
        return bills.map(bill => {
            const penalty =
                bill.dueDate < today && bill.paidAmount < bill.base + bill.additional
                    ? charges.penaltyType === 'percentage'
                        ? Math.round(
                            (bill.base + bill.additional) *
                            charges.penaltyValue / 100
                        )
                        : Number(charges.penaltyValue)
                    : 0;

            const total = bill.base + bill.additional + penalty;
            const outstanding = Math.max(0, total - bill.paidAmount);

            let status = 'Unpaid';
            if (outstanding <= 0) status = 'Paid';
            else if (bill.paidAmount > 0) status = 'Partial';
            else if (bill.dueDate < today) status = 'Overdue';

            return { ...bill, penalty, total, outstanding, status };
        });
    }, [bills, charges, today]);

    const totalBilled = enrichedBills.reduce(
        (sum, bill) => sum + bill.total, 0
    );

    const totalCollected = enrichedBills.reduce(
        (sum, bill) => sum + bill.paidAmount, 0
    );

    const totalOutstanding = enrichedBills.reduce(
        (sum, bill) => sum + bill.outstanding, 0
    );

    const overdueBills = enrichedBills.filter(
        bill => bill.status === 'Overdue'
    );

    const filteredBills = enrichedBills.filter(bill => {
        const text = `${bill.name} ${bill.flat} ${bill.month}`.toLowerCase();

        return (
            text.includes(search.toLowerCase()) &&
            (statusFilter === 'All' || bill.status === statusFilter) &&
            (monthFilter === 'All' || bill.month === monthFilter)
        );
    });

    const uniqueMonths = [...new Set(bills.map(bill => bill.month))];

    const filteredPayments = payments.filter(payment =>
        `${payment.receiptNumber} ${payment.name} ${payment.flat} ${payment.transactionId}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const openPaymentForm = bill => {
        setSelectedBill(bill);
        setPaymentForm({
            ...emptyPaymentForm,
            amount: String(bill.outstanding),
        });
        setPaymentError('');
        setShowPaymentForm(true);
    };

    const handleBillChange = e => {
        const { name, value } = e.target;

        setBillForm(previous => {
            if (name === 'flat') {
                const resident = initialResidents.find(
                    item => item.flat === value
                );
                return {
                    ...previous,
                    flat: value,
                    name: resident?.name || '',
                };
            }

            return { ...previous, [name]: value };
        });

        setBillError('');
    };

    const handleCreateBill = e => {
        e.preventDefault();

        const duplicate = bills.some(
            bill =>
                bill.flat.toLowerCase() === billForm.flat.toLowerCase() &&
                bill.month === billForm.month
        );

        if (duplicate) {
            setBillError('A bill for this flat and month already exists.');
            return;
        }

        const newBill = {
            id: Date.now(),
            flat: billForm.flat,
            name: billForm.name,
            month: billForm.month,
            base: Number(billForm.base),
            additional: Number(billForm.additional),
            penalty: 0,
            paidAmount: 0,
            dueDate: billForm.dueDate,
            status: 'Pending',
            createdAt: today,
        };

        setBills(previous => [...previous, newBill]);
        setBillForm(emptyBillForm);
        setShowBillForm(false);
        setBillError('');
    };

    const generateMonthlyBills = () => {
        const monthValue = window.prompt(
            'Enter billing month in YYYY-MM format (example: 2026-12)'
        );

        if (!monthValue || !/^\d{4}-(0[1-9]|1[0-2])$/.test(monthValue)) {
            if (monthValue) alert('Please enter the month in YYYY-MM format.');
            return;
        }

        const month = getMonthName(monthValue);
        const dueDate = `${monthValue}-10`;

        const newBills = initialResidents
            .filter(resident =>
                !bills.some(
                    bill =>
                        bill.flat === resident.flat &&
                        bill.month === month
                )
            )
            .map((resident, index) => ({
                id: Date.now() + index,
                flat: resident.flat,
                name: resident.name,
                month,
                base: Number(charges.maintenance),
                additional:
                    Number(charges.parking) +
                    Number(charges.water) +
                    Number(charges.sinkingFund) +
                    Number(charges.other),
                penalty: 0,
                paidAmount: 0,
                dueDate,
                status: 'Pending',
                createdAt: today,
            }));

        if (newBills.length === 0) {
            alert(`Bills already exist for all sample flats in ${month}.`);
            return;
        }

        setBills(previous => [...previous, ...newBills]);
        alert(`${newBills.length} bills generated for ${month}.`);
    };

    const handleSaveCharges = e => {
        e.preventDefault();
        setCharges({
            ...chargeForm,
            maintenance: Number(chargeForm.maintenance),
            parking: Number(chargeForm.parking),
            water: Number(chargeForm.water),
            sinkingFund: Number(chargeForm.sinkingFund),
            other: Number(chargeForm.other),
            penaltyValue: Number(chargeForm.penaltyValue),
        });
        setShowChargeSettings(false);
    };

    const handleRecordPayment = e => {
        e.preventDefault();

        const amount = Number(paymentForm.amount);

        if (!amount || amount <= 0) {
            setPaymentError('Enter a valid payment amount.');
            return;
        }

        if (amount > selectedBill.outstanding) {
            setPaymentError(
                `Payment cannot exceed the outstanding amount of ${currency(selectedBill.outstanding)}.`
            );
            return;
        }

        const receiptNumber = `RCP-${Date.now()}`;
        const payment = {
            id: Date.now(),
            receiptNumber,
            billId: selectedBill.id,
            name: selectedBill.name,
            flat: selectedBill.flat,
            month: selectedBill.month,
            amount,
            method: paymentForm.method,
            transactionId: paymentForm.transactionId,
            date: paymentForm.date,
        };

        setPayments(previous => [payment, ...previous]);

        setBills(previous =>
            previous.map(bill =>
                bill.id === selectedBill.id
                    ? { ...bill, paidAmount: bill.paidAmount + amount }
                    : bill
            )
        );

        setShowPaymentForm(false);
        setShowReceipt(payment);
        setSelectedBill(null);
    };

    const downloadReceipt = payment => {
        const content = [
            'SOCIETY PAYMENT RECEIPT',
            '----------------------------------',
            `Receipt Number: ${payment.receiptNumber}`,
            `Resident: ${payment.name}`,
            `Flat: ${payment.flat}`,
            `Billing Month: ${payment.month}`,
            `Payment Date: ${formatDate(payment.date)}`,
            `Amount Paid: ${currency(payment.amount)}`,
            `Payment Method: ${payment.method}`,
            `Transaction ID: ${payment.transactionId || 'Not provided'}`,
            '----------------------------------',
            'Thank you for your payment.',
        ].join('\n');

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = `${payment.receiptNumber}.txt`;
        link.click();

        URL.revokeObjectURL(url);
    };

    const tabs = [
        { id: 'bills', label: 'Bills', icon: Receipt },
        { id: 'charges', label: 'Charge Settings', icon: Settings },
        { id: 'payments', label: 'Payment History', icon: History },
        { id: 'defaulters', label: 'Defaulters', icon: AlertTriangle },
    ];

    return (
        <div className="space-y-6">
            <style>{`
                @media print {
                    body * { visibility: hidden !important; }
                    .receipt-print, .receipt-print * {
                        visibility: visible !important;
                    }
                    .receipt-print {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        background: white !important;
                        color: black !important;
                    }
                    .no-print { display: none !important; }
                }
            `}</style>

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Maintenance & Billing
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Generate bills, manage collections and track defaulters.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => {
                            setChargeForm(charges);
                            setShowChargeSettings(true);
                        }}
                        className="flex items-center gap-2 rounded-lg border border-lotus-200 px-4 py-2.5 text-sm font-medium text-lotus-800 hover:bg-lotus-50"
                    >
                        <Settings size={17} />
                        Configure Charges
                    </button>

                    <button
                        onClick={generateMonthlyBills}
                        className="flex items-center gap-2 rounded-lg bg-lotus-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-800"
                    >
                        <CalendarDays size={17} />
                        Generate Monthly Bills
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Bills"
                    value={bills.length}
                    icon={Receipt}
                />
                <StatCard
                    title="Total Billed"
                    value={currency(totalBilled)}
                    icon={IndianRupee}
                />
                <StatCard
                    title="Amount Collected"
                    value={currency(totalCollected)}
                    icon={CheckCircle2}
                />
                <StatCard
                    title="Outstanding Amount"
                    value={currency(totalOutstanding)}
                    icon={Clock}
                />
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 rounded-xl border border-lotus-100 bg-white p-2 shadow-sm">
                {tabs.map(tab => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${activeTab === tab.id
                                    ? 'bg-lotus-700 text-white'
                                    : 'text-gray-600 hover:bg-lotus-50'
                                }`}
                        >
                            <Icon size={17} />
                            {tab.label}
                            {tab.id === 'defaulters' && overdueBills.length > 0 && (
                                <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-700">
                                    {overdueBills.length}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Bills */}
            {activeTab === 'bills' && (
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="font-semibold text-gray-900">Monthly Bills</h2>
                            <p className="text-sm text-gray-500">
                                View bills and record resident payments.
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setBillForm(emptyBillForm);
                                setBillError('');
                                setShowBillForm(true);
                            }}
                            className="flex items-center gap-2 rounded-lg border border-lotus-200 px-4 py-2.5 text-sm font-medium text-lotus-800 hover:bg-lotus-50"
                        >
                            <Plus size={17} />
                            Create Individual Bill
                        </button>
                    </div>

                    <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                        <div className="mb-5 flex flex-col gap-3 lg:flex-row">
                            <div className="relative flex-1">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search resident or flat..."
                                    className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                                />
                            </div>

                            <select
                                value={monthFilter}
                                onChange={e => setMonthFilter(e.target.value)}
                                className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
                            >
                                <option value="All">All Months</option>
                                {uniqueMonths.map(month => (
                                    <option key={month}>{month}</option>
                                ))}
                            </select>

                            <select
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}
                                className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
                            >
                                <option value="All">All Statuses</option>
                                <option value="Paid">Paid</option>
                                <option value="Unpaid">Unpaid</option>
                                <option value="Partial">Partially Paid</option>
                                <option value="Overdue">Overdue</option>
                            </select>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-left text-sm">
                                <thead>
                                    <tr className="border-b bg-lotus-50 text-gray-600">
                                        <th className="p-3">Flat / Resident</th>
                                        <th className="p-3">Month</th>
                                        <th className="p-3">Bill Amount</th>
                                        <th className="p-3">Paid</th>
                                        <th className="p-3">Balance</th>
                                        <th className="p-3">Due Date</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredBills.map(bill => (
                                        <tr key={bill.id} className="border-b border-gray-100">
                                            <td className="p-3">
                                                <p className="font-medium text-gray-800">{bill.flat}</p>
                                                <p className="text-xs text-gray-500">{bill.name}</p>
                                            </td>
                                            <td className="p-3">{bill.month}</td>
                                            <td className="p-3 font-medium">{currency(bill.total)}</td>
                                            <td className="p-3 text-green-700">{currency(bill.paidAmount)}</td>
                                            <td className="p-3 font-medium">{currency(bill.outstanding)}</td>
                                            <td className="p-3">{formatDate(bill.dueDate)}</td>
                                            <td className="p-3">
                                                <StatusBadge status={bill.status} />
                                            </td>
                                            <td className="p-3">
                                                <div className="flex items-center gap-2">
                                                    {bill.outstanding > 0 && (
                                                        <button
                                                            onClick={() => openPaymentForm(bill)}
                                                            className="text-xs font-semibold text-lotus-700 hover:underline"
                                                        >
                                                            Record Payment
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => {
                                                            const payment = payments.find(
                                                                item => item.billId === bill.id
                                                            );
                                                            if (payment) setShowReceipt(payment);
                                                            else alert('No payment receipt exists for this bill yet.');
                                                        }}
                                                        title="View latest receipt"
                                                        className="rounded p-1.5 text-lotus-700 hover:bg-lotus-50"
                                                    >
                                                        <Eye size={17} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredBills.length === 0 && (
                                        <tr>
                                            <td colSpan="8" className="p-8 text-center text-gray-500">
                                                No bills found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Charge Settings */}
            {activeTab === 'charges' && (
                <div className="rounded-xl border border-lotus-100 bg-white p-6 shadow-sm">
                    <div className="mb-5">
                        <h2 className="font-semibold text-gray-900">Maintenance Charge Configuration</h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Set standard charges used when generating monthly bills.
                        </p>
                    </div>

                    <form onSubmit={handleSaveCharges} className="space-y-5">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <ChargeInput label="Monthly Maintenance" name="maintenance" value={chargeForm.maintenance} onChange={e => setChargeForm({ ...chargeForm, maintenance: e.target.value })} />
                            <ChargeInput label="Parking Charges" name="parking" value={chargeForm.parking} onChange={e => setChargeForm({ ...chargeForm, parking: e.target.value })} />
                            <ChargeInput label="Water Charges" name="water" value={chargeForm.water} onChange={e => setChargeForm({ ...chargeForm, water: e.target.value })} />
                            <ChargeInput label="Sinking Fund" name="sinkingFund" value={chargeForm.sinkingFund} onChange={e => setChargeForm({ ...chargeForm, sinkingFund: e.target.value })} />
                            <ChargeInput label="Additional Charges" name="other" value={chargeForm.other} onChange={e => setChargeForm({ ...chargeForm, other: e.target.value })} />
                            <ChargeInput label="Additional Charge Name" name="otherLabel" value={chargeForm.otherLabel} onChange={e => setChargeForm({ ...chargeForm, otherLabel: e.target.value })} text />
                        </div>

                        <div className="rounded-xl bg-lotus-50 p-5">
                            <h3 className="mb-4 font-semibold text-gray-800">Late Payment Penalty</h3>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="space-y-2">
                                    <span className="block text-sm font-medium text-gray-700">Penalty Type</span>
                                    <select
                                        value={chargeForm.penaltyType}
                                        onChange={e => setChargeForm({ ...chargeForm, penaltyType: e.target.value })}
                                        className="form-input"
                                    >
                                        <option value="fixed">Fixed Amount</option>
                                        <option value="percentage">Percentage of Bill</option>
                                    </select>
                                </label>

                                <ChargeInput
                                    label={chargeForm.penaltyType === 'fixed' ? 'Penalty Amount (₹)' : 'Penalty Percentage (%)'}
                                    value={chargeForm.penaltyValue}
                                    onChange={e => setChargeForm({ ...chargeForm, penaltyValue: e.target.value })}
                                />
                            </div>
                            <p className="mt-3 text-xs text-gray-600">
                                The configured penalty is applied to unpaid bills after their due date.
                            </p>
                        </div>

                        <div className="rounded-lg border border-lotus-100 p-4">
                            <p className="text-sm text-gray-500">Standard monthly bill total per flat</p>
                            <p className="mt-1 text-2xl font-bold text-lotus-800">
                                {currency(
                                    Number(chargeForm.maintenance || 0) +
                                    Number(chargeForm.parking || 0) +
                                    Number(chargeForm.water || 0) +
                                    Number(chargeForm.sinkingFund || 0) +
                                    Number(chargeForm.other || 0)
                                )}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Before late penalties and individual adjustments.
                            </p>
                        </div>

                        <button
                            type="submit"
                            className="rounded-lg bg-lotus-700 px-5 py-3 text-sm font-medium text-white hover:bg-lotus-800"
                        >
                            Save Charge Configuration
                        </button>
                    </form>
                </div>
            )}

            {/* Payment History */}
            {activeTab === 'payments' && (
                <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                    <div className="mb-5">
                        <h2 className="font-semibold text-gray-900">Payment History</h2>
                        <p className="mt-1 text-sm text-gray-500">
                            All payments recorded against maintenance bills.
                        </p>
                    </div>

                    <div className="relative mb-5 max-w-sm">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search receipt, resident or flat..."
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-lotus-500"
                        />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px] text-left text-sm">
                            <thead>
                                <tr className="border-b bg-lotus-50 text-gray-600">
                                    <th className="p-3">Receipt Number</th>
                                    <th className="p-3">Resident / Flat</th>
                                    <th className="p-3">Payment Date</th>
                                    <th className="p-3">Method</th>
                                    <th className="p-3">Transaction ID</th>
                                    <th className="p-3">Amount</th>
                                    <th className="p-3">Receipt</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPayments.map(payment => (
                                    <tr key={payment.id} className="border-b border-gray-100">
                                        <td className="p-3 font-medium">{payment.receiptNumber}</td>
                                        <td className="p-3">
                                            {payment.name}
                                            <p className="text-xs text-gray-500">{payment.flat}</p>
                                        </td>
                                        <td className="p-3">{formatDate(payment.date)}</td>
                                        <td className="p-3">{payment.method}</td>
                                        <td className="p-3">{payment.transactionId || '—'}</td>
                                        <td className="p-3 font-semibold text-green-700">{currency(payment.amount)}</td>
                                        <td className="p-3">
                                            <button
                                                onClick={() => setShowReceipt(payment)}
                                                className="text-xs font-semibold text-lotus-700 hover:underline"
                                            >
                                                View Receipt
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredPayments.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="p-8 text-center text-gray-500">
                                            No payment records found. Record a payment from the Bills tab.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Defaulters */}
            {activeTab === 'defaulters' && (
                <div className="space-y-4">
                    <div className="rounded-xl border border-red-100 bg-red-50 p-5">
                        <div className="flex items-center gap-3">
                            <AlertTriangle className="text-red-600" size={24} />
                            <div>
                                <h2 className="font-semibold text-red-800">Defaulter Tracking</h2>
                                <p className="text-sm text-red-700">
                                    Bills past their due date with outstanding balances.
                                </p>
                            </div>
                        </div>
                        <p className="mt-3 text-2xl font-bold text-red-800">
                            {currency(
                                overdueBills.reduce(
                                    (sum, bill) => sum + bill.outstanding,
                                    0
                                )
                            )}
                        </p>
                        <p className="text-xs text-red-700">
                            Total overdue outstanding amount
                        </p>
                    </div>

                    <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
                        <h3 className="mb-4 font-semibold text-gray-900">
                            Overdue Residents
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[650px] text-left text-sm">
                                <thead>
                                    <tr className="border-b bg-lotus-50 text-gray-600">
                                        <th className="p-3">Resident</th>
                                        <th className="p-3">Flat</th>
                                        <th className="p-3">Billing Month</th>
                                        <th className="p-3">Due Date</th>
                                        <th className="p-3">Penalty</th>
                                        <th className="p-3">Outstanding</th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {overdueBills.map(bill => {
                                        const daysOverdue = Math.max(
                                            0,
                                            Math.floor(
                                                (new Date(today) - new Date(bill.dueDate)) /
                                                86400000
                                            )
                                        );

                                        return (
                                            <tr key={bill.id} className="border-b border-gray-100">
                                                <td className="p-3 font-medium">{bill.name}</td>
                                                <td className="p-3">{bill.flat}</td>
                                                <td className="p-3">{bill.month}</td>
                                                <td className="p-3">
                                                    {formatDate(bill.dueDate)}
                                                    <p className="text-xs text-red-600">
                                                        {daysOverdue} days overdue
                                                    </p>
                                                </td>
                                                <td className="p-3">{currency(bill.penalty)}</td>
                                                <td className="p-3 font-semibold text-red-700">
                                                    {currency(bill.outstanding)}
                                                </td>
                                                <td className="p-3">
                                                    <button
                                                        onClick={() => openPaymentForm(bill)}
                                                        className="text-xs font-semibold text-lotus-700 hover:underline"
                                                    >
                                                        Record Payment
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                    {overdueBills.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="p-8 text-center text-gray-500">
                                                No overdue bills. Great job!
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Bill Modal */}
            {showBillForm && (
                <Modal title="Create Maintenance Bill" onClose={() => setShowBillForm(false)}>
                    <form onSubmit={handleCreateBill} className="space-y-4">
                        <FormField label="Flat Number">
                            <select
                                required
                                name="flat"
                                value={billForm.flat}
                                onChange={handleBillChange}
                                className="form-input"
                            >
                                <option value="">Select Flat</option>
                                {initialResidents.map(resident => (
                                    <option key={resident.flat} value={resident.flat}>
                                        {resident.flat} — {resident.name}
                                    </option>
                                ))}
                            </select>
                        </FormField>

                        <FormField label="Resident Name">
                            <input
                                required
                                value={billForm.name}
                                readOnly
                                className="form-input bg-gray-50"
                                placeholder="Select a flat first"
                            />
                        </FormField>

                        <FormField label="Billing Month">
                            <input
                                required
                                type="month"
                                value="2026-12"
                                onChange={e => setBillForm({
                                    ...billForm,
                                    month: getMonthName(e.target.value),
                                })}
                                className="form-input"
                            />
                            <p className="text-xs text-gray-500">
                                Current default: {billForm.month}
                            </p>
                        </FormField>

                        <FormField label="Payment Due Date">
                            <input
                                required
                                type="date"
                                value={billForm.dueDate}
                                onChange={e => setBillForm({
                                    ...billForm,
                                    dueDate: e.target.value,
                                })}
                                className="form-input"
                            />
                        </FormField>

                        <div className="grid grid-cols-2 gap-3">
                            <FormField label="Base Maintenance (₹)">
                                <input
                                    required
                                    min="0"
                                    type="number"
                                    value={billForm.base}
                                    onChange={e => setBillForm({
                                        ...billForm,
                                        base: e.target.value,
                                    })}
                                    className="form-input"
                                />
                            </FormField>
                            <FormField label="Additional Charges (₹)">
                                <input
                                    min="0"
                                    type="number"
                                    value={billForm.additional}
                                    onChange={e => setBillForm({
                                        ...billForm,
                                        additional: e.target.value,
                                    })}
                                    className="form-input"
                                />
                            </FormField>
                        </div>

                        <div className="rounded-lg bg-lotus-50 p-3">
                            <p className="text-sm text-gray-600">Bill Total</p>
                            <p className="text-xl font-bold text-lotus-800">
                                {currency(
                                    Number(billForm.base || 0) +
                                    Number(billForm.additional || 0)
                                )}
                            </p>
                        </div>

                        {billError && <p className="text-sm text-red-600">{billError}</p>}

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-lotus-700 py-3 font-medium text-white hover:bg-lotus-800"
                        >
                            Create Bill
                        </button>
                    </form>
                </Modal>
            )}

            {/* Payment Modal */}
            {showPaymentForm && selectedBill && (
                <Modal title="Record Payment" onClose={() => setShowPaymentForm(false)}>
                    <form onSubmit={handleRecordPayment} className="space-y-4">
                        <div className="rounded-lg bg-lotus-50 p-4">
                            <p className="font-semibold text-gray-800">
                                {selectedBill.name} — {selectedBill.flat}
                            </p>
                            <p className="mt-1 text-sm text-gray-500">
                                {selectedBill.month}
                            </p>
                            <p className="mt-2 text-sm text-gray-600">
                                Outstanding: <strong>{currency(selectedBill.outstanding)}</strong>
                            </p>
                        </div>

                        <FormField label="Payment Amount (₹)">
                            <input
                                required
                                type="number"
                                min="1"
                                max={selectedBill.outstanding}
                                step="0.01"
                                value={paymentForm.amount}
                                onChange={e => setPaymentForm({
                                    ...paymentForm,
                                    amount: e.target.value,
                                })}
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Payment Method">
                            <select
                                value={paymentForm.method}
                                onChange={e => setPaymentForm({
                                    ...paymentForm,
                                    method: e.target.value,
                                })}
                                className="form-input"
                            >
                                <option>UPI</option>
                                <option>Bank Transfer</option>
                                <option>Cash</option>
                                <option>Cheque</option>
                                <option>Card</option>
                            </select>
                        </FormField>

                        <FormField label="Transaction ID / Reference">
                            <input
                                value={paymentForm.transactionId}
                                onChange={e => setPaymentForm({
                                    ...paymentForm,
                                    transactionId: e.target.value,
                                })}
                                placeholder="Optional transaction reference"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Payment Date">
                            <input
                                required
                                type="date"
                                value={paymentForm.date}
                                onChange={e => setPaymentForm({
                                    ...paymentForm,
                                    date: e.target.value,
                                })}
                                className="form-input"
                            />
                        </FormField>

                        {paymentError && (
                            <p className="text-sm text-red-600">{paymentError}</p>
                        )}

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-lotus-700 py-3 font-medium text-white hover:bg-lotus-800"
                        >
                            Confirm Payment & Generate Receipt
                        </button>
                    </form>
                </Modal>
            )}

            {/* Charge Settings Modal */}
            {showChargeSettings && (
                <Modal title="Configure Maintenance Charges" onClose={() => setShowChargeSettings(false)}>
                    <p className="mb-4 text-sm text-gray-500">
                        Update the standard charges used for future monthly bills.
                    </p>
                    <form onSubmit={handleSaveCharges} className="space-y-4">
                        <ChargeInput label="Monthly Maintenance (₹)" value={chargeForm.maintenance} onChange={e => setChargeForm({ ...chargeForm, maintenance: e.target.value })} />
                        <ChargeInput label="Parking Charges (₹)" value={chargeForm.parking} onChange={e => setChargeForm({ ...chargeForm, parking: e.target.value })} />
                        <ChargeInput label="Water Charges (₹)" value={chargeForm.water} onChange={e => setChargeForm({ ...chargeForm, water: e.target.value })} />
                        <ChargeInput label="Sinking Fund (₹)" value={chargeForm.sinkingFund} onChange={e => setChargeForm({ ...chargeForm, sinkingFund: e.target.value })} />
                        <ChargeInput label="Other Additional Charges (₹)" value={chargeForm.other} onChange={e => setChargeForm({ ...chargeForm, other: e.target.value })} />
                        <FormField label="Penalty Type">
                            <select
                                value={chargeForm.penaltyType}
                                onChange={e => setChargeForm({ ...chargeForm, penaltyType: e.target.value })}
                                className="form-input"
                            >
                                <option value="fixed">Fixed Amount</option>
                                <option value="percentage">Percentage</option>
                            </select>
                        </FormField>
                        <ChargeInput label={chargeForm.penaltyType === 'fixed' ? 'Penalty Amount (₹)' : 'Penalty Percentage (%)'} value={chargeForm.penaltyValue} onChange={e => setChargeForm({ ...chargeForm, penaltyValue: e.target.value })} />
                        <button type="submit" className="w-full rounded-lg bg-lotus-700 py-3 font-medium text-white">
                            Save Configuration
                        </button>
                    </form>
                </Modal>
            )}

            {/* Digital Receipt */}
            {showReceipt && (
                <Modal title="Digital Payment Receipt" onClose={() => setShowReceipt(null)}>
                    <div className="receipt-print space-y-4 rounded-lg border border-gray-200 p-5">
                        <div className="text-center">
                            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
                                <CheckCircle2 size={27} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">
                                Payment Receipt
                            </h2>
                            <p className="text-xs text-gray-500">
                                Society Maintenance Collection
                            </p>
                        </div>

                        <div className="border-t border-dashed pt-4 text-sm">
                            <ReceiptRow label="Receipt Number" value={showReceipt.receiptNumber} />
                            <ReceiptRow label="Resident" value={showReceipt.name} />
                            <ReceiptRow label="Flat Number" value={showReceipt.flat} />
                            <ReceiptRow label="Billing Month" value={showReceipt.month} />
                            <ReceiptRow label="Payment Date" value={formatDate(showReceipt.date)} />
                            <ReceiptRow label="Payment Method" value={showReceipt.method} />
                            <ReceiptRow label="Transaction ID" value={showReceipt.transactionId || '—'} />
                        </div>

                        <div className="rounded-lg bg-green-50 p-4 text-center">
                            <p className="text-sm text-green-700">Amount Received</p>
                            <p className="mt-1 text-3xl font-bold text-green-800">
                                {currency(showReceipt.amount)}
                            </p>
                            <p className="mt-1 text-xs text-green-700">Payment recorded</p>
                        </div>

                        <p className="text-center text-xs text-gray-500">
                            Thank you for your payment.
                        </p>
                    </div>

                    <div className="no-print mt-5 flex flex-wrap gap-2">
                        <button
                            onClick={() => window.print()}
                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-lotus-700 py-3 text-sm font-medium text-white"
                        >
                            <Printer size={17} />
                            Print Receipt
                        </button>
                        <button
                            onClick={() => downloadReceipt(showReceipt)}
                            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-lotus-200 py-3 text-sm font-medium text-lotus-800"
                        >
                            <Download size={17} />
                            Download
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function StatCard({ title, value, icon: Icon }) {
    return (
        <div className="rounded-xl border border-lotus-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>
                <div className="rounded-lg bg-lotus-100 p-2 text-lotus-700">
                    <Icon size={20} />
                </div>
            </div>
            <p className="mt-3 text-xl font-bold text-gray-900">{value}</p>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        Paid: 'bg-green-100 text-green-700',
        Unpaid: 'bg-orange-100 text-orange-700',
        Partial: 'bg-blue-100 text-blue-700',
        Overdue: 'bg-red-100 text-red-700',
    };

    const labels = {
        Paid: 'Paid',
        Unpaid: 'Unpaid',
        Partial: 'Partially Paid',
        Overdue: 'Overdue',
    };

    return (
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
            {labels[status]}
        </span>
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

function ChargeInput({ label, value, onChange, text = false }) {
    return (
        <FormField label={label}>
            <input
                required={!text}
                type={text ? 'text' : 'number'}
                min={text ? undefined : '0'}
                step={text ? undefined : '0.01'}
                value={value}
                onChange={onChange}
                className="form-input"
            />
        </FormField>
    );
}

function ReceiptRow({ label, value }) {
    return (
        <div className="flex justify-between gap-3 border-b border-gray-100 py-2">
            <span className="text-gray-500">{label}</span>
            <span className="break-all text-right font-medium text-gray-800">{value}</span>
        </div>
    );
}

function Modal({ title, onClose, children }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
            <div className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
                <div className="no-print mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                    <button
                        onClick={onClose}
                        aria-label="Close"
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

export default Maintenance;
