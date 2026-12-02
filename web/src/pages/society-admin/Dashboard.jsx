
import { useState } from 'react';
import {
    Building2,
    Users,
    Wallet,
    AlertCircle,
    UserPlus,
    CheckCircle,
    CalendarDays,
    Clock,
    Bell,
    Plus,
    X,
    Wrench,
    Receipt,
    Megaphone,
    Check,
} from 'lucide-react';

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

const initialActivities = [
    {
        id: 1,
        title: 'New resident added',
        description: 'Rahul Patel registered in Flat A-104',
        time: '10:30 AM',
        icon: UserPlus,
        color: 'bg-blue-100 text-blue-700',
    },
    {
        id: 2,
        title: 'Maintenance payment received',
        description: '₹3,500 received from Flat B-202',
        time: '10:15 AM',
        icon: Wallet,
        color: 'bg-green-100 text-green-700',
    },
    {
        id: 3,
        title: 'Complaint resolved',
        description: 'Lift maintenance complaint resolved',
        time: '09:45 AM',
        icon: CheckCircle,
        color: 'bg-emerald-100 text-emerald-700',
    },
    {
        id: 4,
        title: 'New expense submitted',
        description: '₹8,000 expense submitted for approval',
        time: 'Yesterday',
        icon: Receipt,
        color: 'bg-orange-100 text-orange-700',
    },
    {
        id: 5,
        title: 'Society notice published',
        description: 'Water supply maintenance announcement',
        time: 'Yesterday',
        icon: Megaphone,
        color: 'bg-purple-100 text-purple-700',
    },
];

const initialEvents = [
    {
        id: 1,
        title: 'Monthly Maintenance Due',
        date: '2026-12-05',
        time: '09:00',
        category: 'Reminder',
        priority: 'High',
        completed: false,
    },
    {
        id: 2,
        title: 'Society Committee Meeting',
        date: '2026-12-08',
        time: '18:00',
        category: 'Meeting',
        priority: 'Medium',
        completed: false,
    },
    {
        id: 3,
        title: 'Water Tank Cleaning',
        date: '2026-12-12',
        time: '10:00',
        category: 'Maintenance',
        priority: 'Medium',
        completed: false,
    },
    {
        id: 4,
        title: 'Annual General Meeting',
        date: '2026-12-18',
        time: '17:00',
        category: 'Meeting',
        priority: 'High',
        completed: false,
    },
];

const priorityStyles = {
    High: 'bg-red-100 text-red-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Low: 'bg-green-100 text-green-700',
};

function Dashboard() {
    const [activities, setActivities] = useState(initialActivities);
    const [events, setEvents] = useState(initialEvents);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        title: '',
        date: '',
        time: '10:00',
        category: 'Event',
        priority: 'Medium',
    });

    const today = new Date().toISOString().split('T')[0];

    const upcomingEvents = events
        .filter(event => !event.completed && event.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date));

    const completedEvents = events.filter(event => event.completed);

    const addEvent = (e) => {
        e.preventDefault();

        const newEvent = {
            id: Date.now(),
            ...form,
            completed: false,
        };

        setEvents(prev => [...prev, newEvent]);

        setActivities(prev => [
            {
                id: Date.now() + 1,
                title: 'New event added',
                description: `${form.title} scheduled for ${form.date}`,
                time: 'Just now',
                icon: CalendarDays,
                color: 'bg-lotus-100 text-lotus-700',
            },
            ...prev,
        ]);

        setForm({
            title: '',
            date: '',
            time: '10:00',
            category: 'Event',
            priority: 'Medium',
        });

        setShowForm(false);
    };

    const toggleCompleted = (id) => {
        setEvents(prev =>
            prev.map(event =>
                event.id === id
                    ? { ...event, completed: !event.completed }
                    : event
            )
        );
    };

    const formatDate = (date) =>
        new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });

    const formatTime = (time) => {
        if (!time) return '';
        return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-IN', {
            hour: 'numeric',
            minute: '2-digit',
        });
    };

    return (
        <div className="min-h-screen bg-lotus-50 p-4 sm:p-6">

            {/* Dashboard Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">
                    Society Dashboard
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Welcome back! Here's what's happening in your society.
                </p>
            </div>

            {/* Statistics Cards */}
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

            {/* Activities and Events */}
            <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Recent Activities */}
                <section className="rounded-xl border border-lotus-100 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-gray-100 p-5">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Recent Activities
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Latest updates from your society
                            </p>
                        </div>

                        <div className="rounded-lg bg-lotus-100 p-2 text-lotus-700">
                            <Clock size={20} />
                        </div>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {activities.slice(0, 6).map(activity => {
                            const Icon = activity.icon;

                            return (
                                <div
                                    key={activity.id}
                                    className="flex items-start gap-3 p-4"
                                >
                                    <div className={`rounded-lg p-2 ${activity.color}`}>
                                        <Icon size={18} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-sm font-medium text-gray-800">
                                            {activity.title}
                                        </h3>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {activity.description}
                                        </p>
                                    </div>

                                    <span className="whitespace-nowrap text-xs text-gray-400">
                                        {activity.time}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Upcoming Events and Reminders */}
                <section className="rounded-xl border border-lotus-100 bg-white shadow-sm">

                    <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Upcoming Events & Reminders
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Important dates and society activities
                            </p>
                        </div>

                        <button
                            onClick={() => setShowForm(true)}
                            className="flex items-center justify-center gap-2 rounded-lg bg-lotus-700 px-3 py-2 text-sm font-medium text-white hover:bg-lotus-800"
                        >
                            <Plus size={16} />
                            Add Event
                        </button>
                    </div>

                    <div className="space-y-3 p-5">
                        {upcomingEvents.length > 0 ? (
                            upcomingEvents.map(event => (
                                <div
                                    key={event.id}
                                    className="flex items-start gap-3 rounded-lg border border-gray-100 p-3"
                                >
                                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-lotus-50 text-lotus-800">
                                        <CalendarDays size={17} />
                                        <span className="mt-0.5 text-[10px] font-semibold">
                                            {new Date(`${event.date}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit' })}
                                        </span>
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-sm font-semibold text-gray-800">
                                            {event.title}
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {formatDate(event.date)} · {formatTime(event.time)}
                                        </p>

                                        <div className="mt-2 flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] text-gray-600">
                                                {event.category}
                                            </span>

                                            <span className={`rounded-full px-2 py-1 text-[10px] font-medium ${priorityStyles[event.priority]}`}>
                                                {event.priority} Priority
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => toggleCompleted(event.id)}
                                        title="Mark as completed"
                                        className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                                    >
                                        <Check size={18} />
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p className="py-8 text-center text-sm text-gray-500">
                                No upcoming events or reminders.
                            </p>
                        )}
                    </div>

                    {completedEvents.length > 0 && (
                        <div className="border-t border-gray-100 px-5 py-3">
                            <p className="text-xs font-medium text-green-700">
                                {completedEvents.length} completed event(s)
                            </p>
                        </div>
                    )}
                </section>
            </div>

            {/* Add Event Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Add Event or Reminder
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Schedule an important society activity.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowForm(false)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={addEvent} className="space-y-4">

                            <FormField label="Event / Reminder Title">
                                <input
                                    required
                                    maxLength={80}
                                    value={form.title}
                                    onChange={e => setForm({ ...form, title: e.target.value })}
                                    placeholder="e.g. Water tank cleaning"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-lotus-500"
                                />
                            </FormField>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <FormField label="Date">
                                    <input
                                        type="date"
                                        required
                                        min={today}
                                        value={form.date}
                                        onChange={e => setForm({ ...form, date: e.target.value })}
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-lotus-500"
                                    />
                                </FormField>

                                <FormField label="Time">
                                    <input
                                        type="time"
                                        required
                                        value={form.time}
                                        onChange={e => setForm({ ...form, time: e.target.value })}
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-lotus-500"
                                    />
                                </FormField>
                            </div>

                            <FormField label="Category">
                                <select
                                    value={form.category}
                                    onChange={e => setForm({ ...form, category: e.target.value })}
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-lotus-500"
                                >
                                    <option>Event</option>
                                    <option>Reminder</option>
                                    <option>Meeting</option>
                                    <option>Maintenance</option>
                                    <option>Payment Due</option>
                                    <option>Community Activity</option>
                                </select>
                            </FormField>

                            <FormField label="Priority">
                                <select
                                    value={form.priority}
                                    onChange={e => setForm({ ...form, priority: e.target.value })}
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-lotus-500"
                                >
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                </select>
                            </FormField>

                            <div className="flex justify-end gap-3 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-lotus-700 px-4 py-2 text-sm font-medium text-white hover:bg-lotus-800"
                                >
                                    Save Event
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}

function FormField({ label, children }) {
    return (
        <label className="block space-y-1.5">
            <span className="text-sm font-medium text-gray-700">
                {label}
            </span>
            {children}
        </label>
    );
}

export default Dashboard;
