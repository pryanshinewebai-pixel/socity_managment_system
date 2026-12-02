
import { useMemo, useState } from "react";
import {
    Wallet,
    TrendingUp,
    TrendingDown,
    IndianRupee,
    Download,
    Search,
    CalendarDays,
    FileSpreadsheet,
    Building2,
    Receipt,
    CircleAlert,
    CheckCircle2,
    Clock,
    Filter,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const initialIncome = [
    { id: 1, date: "2026-12-01", category: "Maintenance", description: "December Maintenance - A-101", amount: 5000, type: "Income" },
    { id: 2, date: "2026-12-02", category: "Parking", description: "Parking Charges - B-202", amount: 1000, type: "Income" },
    { id: 3, date: "2026-12-03", category: "Facility Booking", description: "Community Hall Booking", amount: 2000, type: "Income" },
    { id: 4, date: "2026-12-04", category: "Other Income", description: "Interest Received", amount: 1500, type: "Income" },
];

const initialExpenses = [
    { id: 1, date: "2026-12-02", category: "Electricity", description: "Common Area Electricity", amount: 8500, vendor: "ABC Electricity" },
    { id: 2, date: "2026-12-05", category: "Housekeeping", description: "Monthly Housekeeping Salary", amount: 12000, vendor: "Clean Society Services" },
    { id: 3, date: "2026-12-08", category: "Security", description: "Security Staff Payment", amount: 18000, vendor: "Secure Guard Agency" },
    { id: 4, date: "2026-12-10", category: "Maintenance", description: "Lift Repair", amount: 4500, vendor: "Lift Care Services" },
];

const initialCollections = [
    { id: 1, month: "December 2026", billed: 250000, collected: 185000, pending: 65000 },
    { id: 2, month: "November 2026", billed: 250000, collected: 220000, pending: 30000 },
    { id: 3, month: "October 2026", billed: 245000, collected: 225000, pending: 20000 },
    { id: 4, month: "September 2026", billed: 245000, collected: 235000, pending: 10000 },
];

const initialOutstanding = [
    { id: 1, resident: "Rahul Sharma", flat: "A-101", amount: 5000, dueDate: "2026-12-10", days: 5, status: "Overdue" },
    { id: 2, resident: "Priya Patel", flat: "A-204", amount: 7500, dueDate: "2026-12-15", days: 0, status: "Pending" },
    { id: 3, resident: "Amit Shah", flat: "B-105", amount: 10000, dueDate: "2026-12-05", days: 10, status: "Overdue" },
    { id: 4, resident: "Neha Mehta", flat: "B-302", amount: 5000, dueDate: "2026-12-18", days: 0, status: "Pending" },
];

const initialVendorPayments = [
    { id: 1, vendor: "ABC Electricity", service: "Electricity", amount: 8500, date: "2026-12-02", status: "Paid" },
    { id: 2, vendor: "Clean Society Services", service: "Housekeeping", amount: 12000, date: "2026-12-05", status: "Paid" },
    { id: 3, vendor: "Secure Guard Agency", service: "Security", amount: 18000, date: "2026-12-08", status: "Pending" },
    { id: 4, vendor: "Lift Care Services", service: "Lift Repair", amount: 4500, date: "2026-12-10", status: "Paid" },
];

const tabs = [
    "Income & Expenses",
    "Monthly Collection",
    "Outstanding Maintenance",
    "Vendor Payments",
    "Financial Summary",
    "Export Reports",
];

const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount || 0);

function SectionTitle({ title, description, children }) {
    return (
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
                <h2 className="text-lg font-semibold text-lotus-950">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
            {children}
        </div>
    );
}

function MetricCard({ title, value, icon: Icon, description }) {
    return (
        <Card className="border-lotus-100 shadow-sm">
            <CardContent className="flex items-center justify-between p-5">
                <div>
                    <p className="text-sm text-muted-foreground">{title}</p>
                    <p className="mt-2 text-xl font-bold text-lotus-950">{value}</p>
                    <p className="mt-1 text-xs text-muted-600">{description}</p>
                </div>
                <div className="rounded-xl bg-lotus-100 p-3 text-lotus-700">
                    <Icon size={22} />
                </div>
            </CardContent>
        </Card>
    );
}

function StatusBadge({ status }) {
    const styles = {
        Paid: "bg-green-100 text-green-700",
        Pending: "bg-yellow-100 text-yellow-700",
        Overdue: "bg-red-100 text-red-700",
        Partial: "bg-orange-100 text-orange-700",
    };

    return (
        <Badge className={`border-0 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
            {status}
        </Badge>
    );
}

function DataTable({ headers, children, empty }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-lotus-100">
            <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-lotus-50 text-lotus-800">
                    <tr>
                        {headers.map((header) => (
                            <th key={header} className="px-4 py-3 font-semibold">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-lotus-100">
                    {children}
                    {empty && (
                        <tr>
                            <td colSpan={headers.length} className="px-4 py-8 text-center text-muted-foreground">
                                No records found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

function exportCSV(filename, rows) {
    if (!rows.length) return;

    const headers = Object.keys(rows[0]);
    const escape = (value) =>
        `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
        headers.map(escape).join(","),
        ...rows.map((row) => headers.map((key) => escape(row[key])).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

export default function AccountingBilling() {
    const [activeTab, setActiveTab] = useState("Income & Expenses");
    const [income, setIncome] = useState(initialIncome);
    const [expenses, setExpenses] = useState(initialExpenses);
    const [collections] = useState(initialCollections);
    const [outstanding, setOutstanding] = useState(initialOutstanding);
    const [vendors, setVendors] = useState(initialVendorPayments);
    const [search, setSearch] = useState("");
    const [period, setPeriod] = useState("December 2026");
    const [showForm, setShowForm] = useState(false);
    const [recordType, setRecordType] = useState("Income");

    const [form, setForm] = useState({
        date: "2026-12-15",
        category: "",
        description: "",
        amount: "",
        vendor: "",
    });

    const totalIncome = useMemo(
        () => income.reduce((sum, item) => sum + Number(item.amount), 0),
        [income]
    );

    const totalExpenses = useMemo(
        () => expenses.reduce((sum, item) => sum + Number(item.amount), 0),
        [expenses]
    );

    const netBalance = totalIncome - totalExpenses;

    const totalBilled = collections.reduce((sum, item) => sum + item.billed, 0);
    const totalCollected = collections.reduce((sum, item) => sum + item.collected, 0);
    const totalPending = outstanding.reduce((sum, item) => sum + item.amount, 0);
    const pendingVendorAmount = vendors
        .filter((item) => item.status === "Pending")
        .reduce((sum, item) => sum + item.amount, 0);

    const filteredIncome = income.filter((item) =>
        `${item.category} ${item.description}`.toLowerCase().includes(search.toLowerCase())
    );

    const filteredExpenses = expenses.filter((item) =>
        `${item.category} ${item.description} ${item.vendor}`.toLowerCase().includes(search.toLowerCase())
    );

    const filteredOutstanding = outstanding.filter((item) =>
        `${item.resident} ${item.flat} ${item.status}`.toLowerCase().includes(search.toLowerCase())
    );

    const filteredVendors = vendors.filter((item) =>
        `${item.vendor} ${item.service} ${item.status}`.toLowerCase().includes(search.toLowerCase())
    );

    const handleAddRecord = (event) => {
        event.preventDefault();

        const amount = Number(form.amount);
        if (!form.category || !form.description || !amount || amount <= 0) return;

        if (recordType === "Income") {
            setIncome((previous) => [
                ...previous,
                {
                    id: Date.now(),
                    date: form.date,
                    category: form.category,
                    description: form.description,
                    amount,
                    type: "Income",
                },
            ]);
        } else {
            setExpenses((previous) => [
                ...previous,
                {
                    id: Date.now(),
                    date: form.date,
                    category: form.category,
                    description: form.description,
                    amount,
                    vendor: form.vendor || "Not specified",
                },
            ]);
        }

        setForm({
            date: "2026-12-15",
            category: "",
            description: "",
            amount: "",
            vendor: "",
        });
        setShowForm(false);
    };

    const markMaintenancePaid = (id) => {
        setOutstanding((previous) => previous.filter((item) => item.id !== id));
    };

    const markVendorPaid = (id) => {
        setVendors((previous) =>
            previous.map((item) =>
                item.id === id ? { ...item, status: "Paid" } : item
            )
        );
    };

    const exportAll = () => {
        exportCSV("society-income-report.csv", income);
        exportCSV("society-expenses-report.csv", expenses);
        exportCSV("society-outstanding-report.csv", outstanding);
        exportCSV("society-vendor-payments.csv", vendors);
    };

    return (
        <div className="space-y-6 pb-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-lotus-950">Account & Billing</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage society finances, collections, expenses and financial reports.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" onClick={() => window.print()}>
                        <Receipt className="mr-2 h-4 w-4" />
                        Print
                    </Button>
                    <Button
                        className="bg-lotus-700 text-white hover:bg-lotus-800"
                        onClick={() => {
                            setRecordType("Income");
                            setShowForm(true);
                        }}
                    >
                        <IndianRupee className="mr-2 h-4 w-4" />
                        Add Record
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                    title="Total Income"
                    value={money(totalIncome)}
                    icon={TrendingUp}
                    description="Recorded income"
                />
                <MetricCard
                    title="Total Expenses"
                    value={money(totalExpenses)}
                    icon={TrendingDown}
                    description="Recorded expenses"
                />
                <MetricCard
                    title="Net Balance"
                    value={money(netBalance)}
                    icon={Wallet}
                    description="Income minus expenses"
                />
                <MetricCard
                    title="Outstanding Maintenance"
                    value={money(totalPending)}
                    icon={CircleAlert}
                    description="Unpaid resident bills"
                />
            </div>

            <div className="flex gap-2 overflow-x-auto border-b border-lotus-200 pb-2">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => {
                            setActiveTab(tab);
                            setSearch("");
                        }}
                        className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${activeTab === tab
                                ? "bg-lotus-700 text-white"
                                : "text-lotus-800 hover:bg-lotus-100"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab !== "Financial Summary" && activeTab !== "Export Reports" && (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full sm:max-w-sm">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search records..."
                            className="pl-9"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <CalendarDays size={17} className="text-lotus-700" />
                        <select
                            value={period}
                            onChange={(event) => setPeriod(event.target.value)}
                            className="rounded-lg border border-lotus-200 bg-white px-3 py-2 text-sm"
                        >
                            <option>December 2026</option>
                            <option>November 2026</option>
                            <option>October 2026</option>
                            <option>September 2026</option>
                        </select>
                    </div>
                </div>
            )}

            {activeTab === "Income & Expenses" && (
                <div className="space-y-6">
                    <SectionTitle
                        title="Income & Expenses Reports"
                        description="View and record all financial transactions."
                    >
                        <Button
                            variant="outline"
                            onClick={() => {
                                setRecordType("Expense");
                                setShowForm(true);
                            }}
                        >
                            <TrendingDown className="mr-2 h-4 w-4" />
                            Add Expense
                        </Button>
                    </SectionTitle>

                    <div className="grid gap-4 lg:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <TrendingUp size={18} className="text-green-600" />
                                    Income Records
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <DataTable
                                    headers={["Date", "Description", "Category", "Amount"]}
                                    empty={filteredIncome.length === 0}
                                >
                                    {filteredIncome.map((item) => (
                                        <tr key={item.id}>
                                            <td className="px-4 py-3">{item.date}</td>
                                            <td className="px-4 py-3 font-medium">{item.description}</td>
                                            <td className="px-4 py-3">{item.category}</td>
                                            <td className="px-4 py-3 font-semibold text-green-700">
                                                {money(item.amount)}
                                            </td>
                                        </tr>
                                    ))}
                                </DataTable>
                                <p className="mt-4 text-right font-semibold">
                                    Total: {money(filteredIncome.reduce((s, i) => s + i.amount, 0))}
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <TrendingDown size={18} className="text-red-600" />
                                    Expense Records
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <DataTable
                                    headers={["Date", "Description", "Vendor", "Amount"]}
                                    empty={filteredExpenses.length === 0}
                                >
                                    {filteredExpenses.map((item) => (
                                        <tr key={item.id}>
                                            <td className="px-4 py-3">{item.date}</td>
                                            <td className="px-4 py-3 font-medium">{item.description}</td>
                                            <td className="px-4 py-3">{item.vendor}</td>
                                            <td className="px-4 py-3 font-semibold text-red-700">
                                                {money(item.amount)}
                                            </td>
                                        </tr>
                                    ))}
                                </DataTable>
                                <p className="mt-4 text-right font-semibold">
                                    Total: {money(filteredExpenses.reduce((s, i) => s + i.amount, 0))}
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardContent className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-sm text-muted-foreground">Net Financial Position</p>
                                <p className="mt-1 text-2xl font-bold text-lotus-950">{money(netBalance)}</p>
                            </div>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    exportCSV("income-report.csv", income);
                                    exportCSV("expenses-report.csv", expenses);
                                }}
                            >
                                <Download className="mr-2 h-4 w-4" />
                                Export Transactions
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}

            {activeTab === "Monthly Collection" && (
                <div className="space-y-5">
                    <SectionTitle
                        title="Monthly Collection"
                        description="Compare maintenance bills generated with the amount collected."
                    />

                    <div className="grid gap-4 sm:grid-cols-3">
                        <MetricCard title="Total Billed" value={money(totalBilled)} icon={Receipt} description="Across displayed months" />
                        <MetricCard title="Total Collected" value={money(totalCollected)} icon={CheckCircle2} description="Across displayed months" />
                        <MetricCard title="Collection Pending" value={money(totalBilled - totalCollected)} icon={Clock} description="Across displayed months" />
                    </div>

                    <Card>
                        <CardContent className="p-5">
                            <DataTable headers={["Month", "Total Billed", "Collected", "Pending", "Collection Rate"]}>
                                {collections.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-4 py-4 font-medium">{item.month}</td>
                                        <td className="px-4 py-4">{money(item.billed)}</td>
                                        <td className="px-4 py-4 text-green-700">{money(item.collected)}</td>
                                        <td className="px-4 py-4 text-red-700">{money(item.pending)}</td>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="h-2 w-20 overflow-hidden rounded-full bg-lotus-100">
                                                    <div
                                                        className="h-full rounded-full bg-lotus-600"
                                                        style={{ width: `${(item.collected / item.billed) * 100}%` }}
                                                    />
                                                </div>
                                                <span>{Math.round((item.collected / item.billed) * 100)}%</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </DataTable>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => exportCSV("monthly-collection.csv", collections)}
                            >
                                <Download className="mr-2 h-4 w-4" />
                                Export Monthly Collection
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}

            {activeTab === "Outstanding Maintenance" && (
                <div className="space-y-5">
                    <SectionTitle
                        title="Outstanding Maintenance"
                        description="Track pending maintenance payments and overdue flats."
                    />

                    <div className="grid gap-4 sm:grid-cols-3">
                        <MetricCard title="Outstanding Amount" value={money(totalPending)} icon={IndianRupee} description="Current demo records" />
                        <MetricCard title="Pending Flats" value={outstanding.length} icon={Building2} description="Unpaid maintenance records" />
                        <MetricCard title="Overdue Records" value={outstanding.filter((i) => i.status === "Overdue").length} icon={CircleAlert} description="Past due date" />
                    </div>

                    <Card>
                        <CardContent className="p-5">
                            <DataTable
                                headers={["Resident", "Flat", "Amount Due", "Due Date", "Days Overdue", "Status", "Action"]}
                                empty={filteredOutstanding.length === 0}
                            >
                                {filteredOutstanding.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-4 py-3 font-medium">{item.resident}</td>
                                        <td className="px-4 py-3">{item.flat}</td>
                                        <td className="px-4 py-3 font-semibold">{money(item.amount)}</td>
                                        <td className="px-4 py-3">{item.dueDate}</td>
                                        <td className="px-4 py-3">{item.days}</td>
                                        <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                                        <td className="px-4 py-3">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => markMaintenancePaid(item.id)}
                                            >
                                                Mark Paid
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </DataTable>
                            <p className="mt-3 text-xs text-muted-foreground">
                                Demo action: Mark Paid removes the outstanding record. In production, this must happen only after verifying the payment.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            )}

            {activeTab === "Vendor Payments" && (
                <div className="space-y-5">
                    <SectionTitle
                        title="Vendor Payment Reports"
                        description="Review payments made to society service providers."
                    />

                    <div className="grid gap-4 sm:grid-cols-3">
                        <MetricCard title="Total Vendor Payments" value={money(vendors.reduce((s, i) => s + i.amount, 0))} icon={Wallet} description="All listed vendor records" />
                        <MetricCard title="Paid Amount" value={money(vendors.filter((i) => i.status === "Paid").reduce((s, i) => s + i.amount, 0))} icon={CheckCircle2} description="Payments marked paid" />
                        <MetricCard title="Pending Amount" value={money(pendingVendorAmount)} icon={Clock} description="Awaiting payment" />
                    </div>

                    <Card>
                        <CardContent className="p-5">
                            <DataTable
                                headers={["Vendor", "Service", "Payment Date", "Amount", "Status", "Action"]}
                                empty={filteredVendors.length === 0}
                            >
                                {filteredVendors.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-4 py-3 font-medium">{item.vendor}</td>
                                        <td className="px-4 py-3">{item.service}</td>
                                        <td className="px-4 py-3">{item.date}</td>
                                        <td className="px-4 py-3 font-semibold">{money(item.amount)}</td>
                                        <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                                        <td className="px-4 py-3">
                                            {item.status === "Pending" ? (
                                                <Button size="sm" variant="outline" onClick={() => markVendorPaid(item.id)}>
                                                    Mark Paid
                                                </Button>
                                            ) : (
                                                <span className="text-xs text-green-700">Completed</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </DataTable>
                            <Button
                                variant="outline"
                                className="mt-4"
                                onClick={() => exportCSV("vendor-payment-report.csv", vendors)}
                            >
                                <Download className="mr-2 h-4 w-4" />
                                Export Vendor Report
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}

            {activeTab === "Financial Summary" && (
                <div className="space-y-5">
                    <SectionTitle
                        title="Society Financial Summary"
                        description="A consolidated overview of the society's financial position."
                    />

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        <MetricCard title="Total Income" value={money(totalIncome)} icon={TrendingUp} description="All recorded income" />
                        <MetricCard title="Total Expenses" value={money(totalExpenses)} icon={TrendingDown} description="All recorded expenses" />
                        <MetricCard title="Net Balance" value={money(netBalance)} icon={Wallet} description="Income less expenses" />
                        <MetricCard title="Maintenance Billed" value={money(totalBilled)} icon={Receipt} description="Displayed collection months" />
                        <MetricCard title="Maintenance Collected" value={money(totalCollected)} icon={CheckCircle2} description="Displayed collection months" />
                        <MetricCard title="Vendor Payments Pending" value={money(pendingVendorAmount)} icon={Clock} description="Unpaid vendor records" />
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Income vs Expenses</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span>Income</span>
                                    <strong>{money(totalIncome)}</strong>
                                </div>
                                <div className="h-3 rounded-full bg-lotus-100">
                                    <div className="h-3 rounded-full bg-green-600" style={{ width: "100%" }} />
                                </div>
                            </div>
                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span>Expenses</span>
                                    <strong>{money(totalExpenses)}</strong>
                                </div>
                                <div className="h-3 rounded-full bg-lotus-100">
                                    <div
                                        className="h-3 rounded-full bg-red-500"
                                        style={{ width: `${totalIncome ? Math.min(100, (totalExpenses / totalIncome) * 100) : 0}%` }}
                                    />
                                </div>
                            </div>
                            <div className="rounded-xl bg-lotus-50 p-4">
                                <p className="text-sm text-lotus-800">Current Net Balance</p>
                                <p className="mt-1 text-2xl font-bold text-lotus-950">{money(netBalance)}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {activeTab === "Export Reports" && (
                <div className="space-y-5">
                    <SectionTitle
                        title="Export Financial Reports"
                        description="Download financial data as CSV files for Excel or accounting records."
                    />

                    <div className="grid gap-4 md:grid-cols-2">
                        {[
                            { title: "Income Report", desc: "All income transactions.", action: () => exportCSV("income-report.csv", income) },
                            { title: "Expense Report", desc: "All expense transactions and vendors.", action: () => exportCSV("expense-report.csv", expenses) },
                            { title: "Monthly Collection", desc: "Billed, collected and pending amounts.", action: () => exportCSV("monthly-collection.csv", collections) },
                            { title: "Outstanding Maintenance", desc: "Unpaid resident maintenance records.", action: () => exportCSV("outstanding-maintenance.csv", outstanding) },
                            { title: "Vendor Payments", desc: "Vendor payment history and status.", action: () => exportCSV("vendor-payments.csv", vendors) },
                        ].map((report) => (
                            <Card key={report.title}>
                                <CardContent className="flex items-center justify-between gap-4 p-5">
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-xl bg-lotus-100 p-3 text-lotus-700">
                                            <FileSpreadsheet size={22} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-lotus-950">{report.title}</p>
                                            <p className="mt-1 text-xs text-muted-foreground">{report.desc}</p>
                                        </div>
                                    </div>
                                    <Button size="sm" variant="outline" onClick={report.action}>
                                        <Download size={15} className="mr-1" />
                                        CSV
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <Card>
                        <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                            <div>
                                <p className="font-semibold text-lotus-950">Export All Reports</p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Download income, expenses, outstanding and vendor payment data.
                                </p>
                            </div>
                            <Button className="bg-lotus-700 text-white hover:bg-lotus-800" onClick={exportAll}>
                                <Download className="mr-2 h-4 w-4" />
                                Export All
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}

            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-lotus-950">
                                    Add {recordType} Record
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Enter the transaction details below.
                                </p>
                            </div>
                            <button
                                onClick={() => setShowForm(false)}
                                className="rounded-lg px-3 py-1 text-xl text-gray-500 hover:bg-gray-100"
                                aria-label="Close form"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleAddRecord} className="space-y-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium">Date</label>
                                <Input
                                    type="date"
                                    value={form.date}
                                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">Category</label>
                                <Input
                                    placeholder={recordType === "Income" ? "e.g. Maintenance" : "e.g. Electricity"}
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium">Description</label>
                                <Input
                                    placeholder="Enter transaction description"
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    required
                                />
                            </div>

                            {recordType === "Expense" && (
                                <div>
                                    <label className="mb-1 block text-sm font-medium">Vendor Name</label>
                                    <Input
                                        placeholder="Enter vendor name"
                                        value={form.vendor}
                                        onChange={(e) => setForm({ ...form, vendor: e.target.value })}
                                    />
                                </div>
                            )}

                            <div>
                                <label className="mb-1 block text-sm font-medium">Amount (₹)</label>
                                <Input
                                    type="number"
                                    min="1"
                                    placeholder="Enter amount"
                                    value={form.amount}
                                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                                    Cancel
                                </Button>
                                <Button type="submit" className="bg-lotus-700 text-white hover:bg-lotus-800">
                                    Save Record
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
