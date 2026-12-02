import { useMemo, useState } from 'react';
import {
    CalendarDays,
    Plus,
    Building2,
    Dumbbell,
    Users,
    CheckCircle2,
    IndianRupee,
    Trash2,
    Pencil,
    Eye,
    X,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';

const initialFacilities = [
    {
        id: 1,
        name: 'Clubhouse',
        category: 'Clubhouse',
        description: 'Indoor clubhouse for private gatherings and celebrations.',
        charge: 3000,
        advance: 1000,
        deposit: 2000,
        capacity: 100,
        unit: 'Per booking',
        active: true,
    },
    {
        id: 2,
        name: 'Community Hall',
        category: 'Community Hall',
        description: 'Multipurpose hall for society events and functions.',
        charge: 5000,
        advance: 2000,
        deposit: 3000,
        capacity: 200,
        unit: 'Per booking',
        active: true,
    },
    {
        id: 3,
        name: 'Gym',
        category: 'Shared Facility',
        description: 'Common gym facility for society residents.',
        charge: 500,
        advance: 200,
        deposit: 0,
        capacity: 20,
        unit: 'Per session',
        active: true,
    },
    {
        id: 4,
        name: 'Swimming Pool',
        category: 'Shared Facility',
        description: 'Shared swimming pool facility.',
        charge: 300,
        advance: 100,
        deposit: 0,
        capacity: 15,
        unit: 'Per session',
        active: true,
    },
];

const initialBookings = [
    {
        id: 101,
        resident: 'Rahul Sharma',
        flat: 'A-101',
        facilityId: 1,
        date: '2026-12-10',
        startTime: '10:00',
        endTime: '14:00',
        purpose: 'Birthday Celebration',
        guests: 40,
        advancePaid: 1000,
        balancePaid: 0,
        depositPaid: 0,
        status: 'Pending Approval',
        paymentStatus: 'Advance Paid',
        requestedOn: '2026-12-02',
    },
    {
        id: 102,
        resident: 'Priya Patel',
        flat: 'B-203',
        facilityId: 2,
        date: '2026-12-12',
        startTime: '16:00',
        endTime: '20:00',
        purpose: 'Family Function',
        guests: 80,
        advancePaid: 2000,
        balancePaid: 0,
        depositPaid: 0,
        status: 'Approved',
        paymentStatus: 'Advance Paid',
        requestedOn: '2026-12-01',
    },
    {
        id: 103,
        resident: 'Amit Shah',
        flat: 'A-302',
        facilityId: 3,
        date: '2026-12-08',
        startTime: '07:00',
        endTime: '08:00',
        purpose: 'Gym Session',
        guests: 1,
        advancePaid: 0,
        balancePaid: 0,
        depositPaid: 0,
        status: 'Pending Approval',
        paymentStatus: 'Advance Pending',
        requestedOn: '2026-12-02',
    },
];

const tabs = [
    { name: 'Clubhouse Booking', icon: Building2 },
    { name: 'Community Hall', icon: Users },
    { name: 'Shared Facilities', icon: Dumbbell },
    { name: 'Booking Approvals', icon: CheckCircle2 },
    { name: 'Booking Charges', icon: IndianRupee },
    { name: 'Availability Calendar', icon: CalendarDays },
];

const today = new Date().toISOString().slice(0, 10);

function FacilityBooking() {
    const [activeTab, setActiveTab] = useState('Clubhouse Booking');
    const [facilities, setFacilities] = useState(initialFacilities);
    const [bookings, setBookings] = useState(initialBookings);

    const [showBookingForm, setShowBookingForm] = useState(false);
    const [showFacilityForm, setShowFacilityForm] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [editingFacilityId, setEditingFacilityId] = useState(null);
    const [calendarDate, setCalendarDate] = useState(new Date(2026, 11, 1));
    const [calendarFacility, setCalendarFacility] = useState('all');
    const [approvalFilter, setApprovalFilter] = useState('All');

    const [bookingForm, setBookingForm] = useState({
        resident: '',
        flat: '',
        facilityId: '',
        date: '',
        startTime: '',
        endTime: '',
        purpose: '',
        guests: 1,
        advancePaid: 0,
    });

    const [facilityForm, setFacilityForm] = useState({
        name: '',
        category: 'Shared Facility',
        description: '',
        charge: '',
        advance: '',
        deposit: '',
        capacity: '',
        unit: 'Per booking',
        active: true,
    });

    const inputClass =
        'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-lotus-500 focus:ring-2 focus:ring-lotus-100';

    const cardClass =
        'rounded-xl border border-gray-100 bg-white p-5 shadow-sm';

    const primaryButton =
        'inline-flex items-center justify-center gap-2 rounded-lg bg-lotus-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-700';

    const secondaryButton =
        'inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50';

    const getFacility = (id) =>
        facilities.find((facility) => facility.id === Number(id));

    const getBookingTotal = (booking) => {
        const facility = getFacility(booking.facilityId);
        return facility ? facility.charge : 0;
    };

    const getRemaining = (booking) => {
        return Math.max(
            0,
            getBookingTotal(booking) -
            booking.advancePaid -
            booking.balancePaid
        );
    };

    const getPaymentStatus = (booking) => {
        const remaining = getRemaining(booking);

        if (remaining === 0) return 'Fully Paid';
        if (booking.advancePaid > 0) return 'Advance Paid';

        return 'Advance Pending';
    };

    const updateBooking = (id, updates) => {
        setBookings((current) =>
            current.map((booking) =>
                booking.id === id ? { ...booking, ...updates } : booking
            )
        );

        setSelectedBooking((current) =>
            current?.id === id ? { ...current, ...updates } : current
        );
    };

    const totalAdvanceCollected = bookings.reduce(
        (sum, booking) => sum + booking.advancePaid,
        0
    );

    const pendingApprovals = bookings.filter(
        (booking) => booking.status === 'Pending Approval'
    ).length;

    const openBookingForm = (facilityId = '') => {
        setBookingForm({
            resident: '',
            flat: '',
            facilityId: facilityId ? String(facilityId) : '',
            date: '',
            startTime: '',
            endTime: '',
            purpose: '',
            guests: 1,
            advancePaid: 0,
        });

        setShowBookingForm(true);
    };

    const isSlotAvailable = (
        facilityId,
        date,
        startTime,
        endTime,
        excludeId = null
    ) => {
        return !bookings.some((booking) => {
            if (
                booking.facilityId !== Number(facilityId) ||
                booking.date !== date ||
                booking.id === excludeId ||
                ['Rejected', 'Cancelled'].includes(booking.status)
            ) {
                return false;
            }

            return (
                startTime < booking.endTime &&
                endTime > booking.startTime
            );
        });
    };

    const saveBooking = (event) => {
        event.preventDefault();

        const facility = getFacility(bookingForm.facilityId);

        if (!facility) {
            alert('Please select a facility.');
            return;
        }

        if (!facility.active) {
            alert('This facility is currently inactive.');
            return;
        }

        if (bookingForm.startTime >= bookingForm.endTime) {
            alert('End time must be later than start time.');
            return;
        }

        if (
            !isSlotAvailable(
                facility.id,
                bookingForm.date,
                bookingForm.startTime,
                bookingForm.endTime
            )
        ) {
            alert('This time slot is already booked or requested.');
            return;
        }

        const advancePaid = Number(bookingForm.advancePaid || 0);

        if (
            !Number.isFinite(advancePaid) ||
            advancePaid > facility.advance ||
            advancePaid < 0
        ) {
            alert('Enter a valid advance amount.');
            return;
        }

        const booking = {
            ...bookingForm,
            id: Date.now(),
            facilityId: Number(bookingForm.facilityId),
            guests: Number(bookingForm.guests),
            advancePaid,
            balancePaid: 0,
            depositPaid: 0,
            status: 'Pending Approval',
            paymentStatus:
                advancePaid >= facility.advance
                    ? 'Advance Paid'
                    : advancePaid > 0
                        ? 'Partial Advance'
                        : 'Advance Pending',
            requestedOn: today,
        };

        setBookings((current) => [booking, ...current]);
        setShowBookingForm(false);

        alert('Booking request added. It is waiting for admin approval.');
    };

    // Record advance payment separately before approving a booking.
    const recordAdvancePayment = (booking) => {
        const facility = getFacility(booking.facilityId);
        const requiredAdvance = facility?.advance || 0;

        const remainingAdvance = Math.max(
            0,
            requiredAdvance - booking.advancePaid
        );

        if (remainingAdvance === 0) {
            alert('Required advance has already been received.');
            return;
        }

        const input = window.prompt(
            `Record Advance Payment\n\nRequired Advance: ₹${requiredAdvance}\nAlready Received: ₹${booking.advancePaid}\nRemaining Advance: ₹${remainingAdvance}\n\nEnter the amount actually received:`
        );

        if (input === null) return;

        const amount = Number(input);

        if (
            !Number.isFinite(amount) ||
            amount <= 0 ||
            amount > remainingAdvance
        ) {
            alert(
                `Please enter a valid amount between ₹1 and ₹${remainingAdvance}.`
            );
            return;
        }

        const updatedAdvance = booking.advancePaid + amount;

        updateBooking(booking.id, {
            advancePaid: updatedAdvance,
            paymentStatus:
                updatedAdvance >= requiredAdvance
                    ? 'Advance Paid'
                    : 'Partial Advance',
        });

        alert(
            updatedAdvance >= requiredAdvance
                ? 'Advance payment recorded successfully. You can now approve the booking.'
                : `Partial advance recorded. Remaining amount: ₹${requiredAdvance - updatedAdvance}`
        );
    };

    // Approve only after the required advance is received.
    const approveBooking = (booking) => {
        const facility = getFacility(booking.facilityId);
        const requiredAdvance = facility?.advance || 0;

        const remainingAdvance = Math.max(
            0,
            requiredAdvance - booking.advancePaid
        );

        if (remainingAdvance > 0) {
            alert(
                `Advance payment is still pending.\n\nRequired Advance: ₹${requiredAdvance}\nAlready Received: ₹${booking.advancePaid}\nRemaining Advance: ₹${remainingAdvance}`
            );
            return;
        }

        updateBooking(booking.id, {
            status: 'Approved',
            paymentStatus: getPaymentStatus(booking),
        });

        alert('Booking approved successfully!');
    };

    const rejectBooking = (id) => {
        updateBooking(id, { status: 'Rejected' });
    };

    const cancelBooking = (id) => {
        if (!window.confirm('Cancel this booking?')) return;

        updateBooking(id, { status: 'Cancelled' });
    };

    const recordPayment = (booking) => {
        const remaining = getRemaining(booking);

        if (remaining <= 0) {
            alert('No remaining booking balance.');
            return;
        }

        const input = window.prompt(
            `Enter payment amount. Remaining balance: ₹${remaining}`
        );

        if (input === null) return;

        const amount = Number(input);

        if (
            !Number.isFinite(amount) ||
            amount <= 0 ||
            amount > remaining
        ) {
            alert('Enter a valid amount within the remaining balance.');
            return;
        }

        const updatedBooking = {
            ...booking,
            balancePaid: booking.balancePaid + amount,
        };

        updateBooking(booking.id, {
            balancePaid: updatedBooking.balancePaid,
            paymentStatus: getRemaining(updatedBooking) - amount === 0
                ? 'Fully Paid'
                : 'Balance Pending',
        });
    };

    const recordDeposit = (booking) => {
        const facility = getFacility(booking.facilityId);

        const remaining = Math.max(
            0,
            (facility?.deposit || 0) - booking.depositPaid
        );

        if (!remaining) {
            alert('Security deposit has already been recorded.');
            return;
        }

        const input = window.prompt(
            `Enter deposit received. Remaining deposit: ₹${remaining}`
        );

        if (input === null) return;

        const amount = Number(input);

        if (
            !Number.isFinite(amount) ||
            amount <= 0 ||
            amount > remaining
        ) {
            alert('Enter a valid deposit amount.');
            return;
        }

        updateBooking(booking.id, {
            depositPaid: booking.depositPaid + amount,
        });
    };

    const openFacilityForm = (facility = null) => {
        setEditingFacilityId(facility?.id ?? null);

        setFacilityForm(
            facility
                ? {
                    name: facility.name,
                    category: facility.category,
                    description: facility.description,
                    charge: String(facility.charge),
                    advance: String(facility.advance),
                    deposit: String(facility.deposit),
                    capacity: String(facility.capacity),
                    unit: facility.unit,
                    active: facility.active,
                }
                : {
                    name: '',
                    category: 'Shared Facility',
                    description: '',
                    charge: '',
                    advance: '',
                    deposit: '',
                    capacity: '',
                    unit: 'Per booking',
                    active: true,
                }
        );

        setShowFacilityForm(true);
    };

    const saveFacility = (event) => {
        event.preventDefault();

        const charge = Number(facilityForm.charge);
        const advance = Number(facilityForm.advance);
        const deposit = Number(facilityForm.deposit);

        if (
            !Number.isFinite(charge) ||
            !Number.isFinite(advance) ||
            !Number.isFinite(deposit) ||
            charge < 0 ||
            advance < 0 ||
            deposit < 0 ||
            advance > charge
        ) {
            alert('Enter valid charges. Advance cannot exceed booking charge.');
            return;
        }

        const facilityData = {
            ...facilityForm,
            charge,
            advance,
            deposit,
            capacity: Number(facilityForm.capacity || 0),
        };

        if (editingFacilityId) {
            setFacilities((current) =>
                current.map((facility) =>
                    facility.id === editingFacilityId
                        ? { ...facility, ...facilityData }
                        : facility
                )
            );
        } else {
            setFacilities((current) => [
                ...current,
                { id: Date.now(), ...facilityData },
            ]);
        }

        setShowFacilityForm(false);
    };

    const deleteFacility = (id) => {
        const hasBookings = bookings.some(
            (booking) => booking.facilityId === id
        );

        if (hasBookings) {
            alert('This facility has booking records. Deactivate it instead.');
            return;
        }

        if (!window.confirm('Delete this facility?')) return;

        setFacilities((current) =>
            current.filter((facility) => facility.id !== id)
        );
    };

    const changeMonth = (amount) => {
        setCalendarDate(
            new Date(
                calendarDate.getFullYear(),
                calendarDate.getMonth() + amount,
                1
            )
        );
    };

    const monthName = calendarDate.toLocaleString('en-IN', {
        month: 'long',
        year: 'numeric',
    });

    const daysInMonth = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() + 1,
        0
    ).getDate();

    const firstDay = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth(),
        1
    ).getDay();

    const calendarCells = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    const calendarBookings = useMemo(
        () =>
            bookings.filter(
                (booking) =>
                    calendarFacility === 'all' ||
                    booking.facilityId === Number(calendarFacility)
            ),
        [bookings, calendarFacility]
    );

    const formatCurrency = (amount) =>
        `₹${Number(amount || 0).toLocaleString('en-IN')}`;

    const statusStyle = (status) => {
        if (['Approved', 'Fully Paid', 'Advance Paid'].includes(status)) {
            return 'bg-green-50 text-green-700';
        }

        if (['Rejected', 'Cancelled'].includes(status)) {
            return 'bg-red-50 text-red-700';
        }

        return 'bg-amber-50 text-amber-700';
    };

    const facilityTabs = [
        'Clubhouse Booking',
        'Community Hall',
        'Shared Facilities',
    ];

    const categoryForTab = {
        'Clubhouse Booking': 'Clubhouse',
        'Community Hall': 'Community Hall',
        'Shared Facilities': 'Shared Facility',
    };

    const filteredFacilities = facilities.filter(
        (facility) => facility.category === categoryForTab[activeTab]
    );

    const filteredApprovals = bookings.filter(
        (booking) =>
            approvalFilter === 'All' ||
            booking.status === approvalFilter
    );

    const renderBookingDetails = (booking) => {
        const facility = getFacility(booking.facilityId);

        return (
            <div
                key={booking.id}
                className="rounded-xl border border-gray-100 p-4"
            >
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h3 className="font-semibold text-gray-800">
                            {facility?.name || 'Facility'}
                        </h3>

                        <p className="mt-1 text-sm text-gray-600">
                            {booking.resident} · Flat {booking.flat}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            {booking.date} · {booking.startTime}–{booking.endTime}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Purpose: {booking.purpose}
                        </p>
                    </div>

                    <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(
                            booking.status
                        )}`}
                    >
                        {booking.status}
                    </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-gray-50 p-3 sm:grid-cols-4">
                    <div>
                        <p className="text-xs text-gray-500">Total Charge</p>
                        <p className="mt-1 text-sm font-semibold">
                            {formatCurrency(getBookingTotal(booking))}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">Advance Paid</p>
                        <p className="mt-1 text-sm font-semibold">
                            {formatCurrency(booking.advancePaid)}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">Balance</p>
                        <p className="mt-1 text-sm font-semibold">
                            {formatCurrency(getRemaining(booking))}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-500">Deposit Paid</p>
                        <p className="mt-1 text-sm font-semibold">
                            {formatCurrency(booking.depositPaid)}
                        </p>
                    </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(
                            booking.paymentStatus
                        )}`}
                    >
                        {booking.paymentStatus}
                    </span>

                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => setSelectedBooking(booking)}
                            className={secondaryButton}
                        >
                            <Eye size={15} />
                            Details
                        </button>

                        {booking.status === 'Pending Approval' && (
                            <>
                                {booking.advancePaid <
                                    (facility?.advance || 0) && (
                                        <button
                                            onClick={() =>
                                                recordAdvancePayment(booking)
                                            }
                                            className="inline-flex items-center gap-1 rounded-lg border border-lotus-300 px-3 py-2 text-xs font-medium text-lotus-700 hover:bg-lotus-50"
                                        >
                                            <IndianRupee size={14} />
                                            Record Advance
                                        </button>
                                    )}

                                <button
                                    onClick={() => approveBooking(booking)}
                                    className="rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700"
                                >
                                    Approve
                                </button>

                                <button
                                    onClick={() => rejectBooking(booking.id)}
                                    className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                                >
                                    Reject
                                </button>
                            </>
                        )}

                        {booking.status === 'Approved' &&
                            getRemaining(booking) > 0 && (
                                <button
                                    onClick={() => recordPayment(booking)}
                                    className={primaryButton}
                                >
                                    <IndianRupee size={15} />
                                    Record Balance
                                </button>
                            )}

                        {booking.status === 'Approved' &&
                            booking.depositPaid <
                            (facility?.deposit || 0) && (
                                <button
                                    onClick={() => recordDeposit(booking)}
                                    className={secondaryButton}
                                >
                                    Record Deposit
                                </button>
                            )}

                        {['Pending Approval', 'Approved'].includes(
                            booking.status
                        ) && (
                                <button
                                    onClick={() => cancelBooking(booking.id)}
                                    className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                            )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Facility Booking
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage shared facilities, bookings, payments and availability.
                    </p>
                </div>

                {facilityTabs.includes(activeTab) && (
                    <button
                        onClick={() => openBookingForm()}
                        className={primaryButton}
                    >
                        <Plus size={17} />
                        New Booking
                    </button>
                )}

                {activeTab === 'Booking Charges' && (
                    <button
                        onClick={() => openFacilityForm()}
                        className={primaryButton}
                    >
                        <Plus size={17} />
                        Add Facility
                    </button>
                )}
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className={cardClass}>
                    <p className="text-sm text-gray-500">Total Facilities</p>
                    <p className="mt-3 text-2xl font-bold text-gray-800">
                        {facilities.length}
                    </p>
                </div>

                <div className={cardClass}>
                    <p className="text-sm text-gray-500">Total Bookings</p>
                    <p className="mt-3 text-2xl font-bold text-gray-800">
                        {bookings.length}
                    </p>
                </div>

                <div className={cardClass}>
                    <p className="text-sm text-gray-500">Pending Approvals</p>
                    <p className="mt-3 text-2xl font-bold text-amber-600">
                        {pendingApprovals}
                    </p>
                </div>

                <div className={cardClass}>
                    <p className="text-sm text-gray-500">Advance Collected</p>
                    <p className="mt-3 text-2xl font-bold text-green-700">
                        {formatCurrency(totalAdvanceCollected)}
                    </p>
                </div>
            </div>

            {/* Navigation tabs */}
            <div className="overflow-x-auto border-b border-gray-200">
                <div className="flex min-w-max gap-6">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;

                        return (
                            <button
                                key={tab.name}
                                onClick={() => setActiveTab(tab.name)}
                                className={`flex items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium ${activeTab === tab.name
                                        ? 'border-lotus-600 text-lotus-700'
                                        : 'border-transparent text-gray-500 hover:text-gray-800'
                                    }`}
                            >
                                <Icon size={17} />
                                {tab.name}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Facility booking sections */}
            {facilityTabs.includes(activeTab) && (
                <div className="space-y-4">
                    <div className={cardClass}>
                        <h2 className="text-lg font-semibold text-gray-800">
                            {activeTab}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Select a facility to create and manage its bookings.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                        {filteredFacilities.map((facility) => (
                            <div key={facility.id} className={cardClass}>
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {facility.name}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {facility.description}
                                        </p>
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-medium ${facility.active
                                                ? 'bg-green-50 text-green-700'
                                                : 'bg-gray-100 text-gray-500'
                                            }`}
                                    >
                                        {facility.active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>

                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div className="rounded-lg bg-gray-50 p-3">
                                        <p className="text-xs text-gray-500">
                                            Booking Charge
                                        </p>
                                        <p className="mt-1 font-semibold text-gray-800">
                                            {formatCurrency(facility.charge)}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-3">
                                        <p className="text-xs text-gray-500">
                                            Advance Required
                                        </p>
                                        <p className="mt-1 font-semibold text-gray-800">
                                            {formatCurrency(facility.advance)}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-3">
                                        <p className="text-xs text-gray-500">
                                            Security Deposit
                                        </p>
                                        <p className="mt-1 font-semibold text-gray-800">
                                            {formatCurrency(facility.deposit)}
                                        </p>
                                    </div>

                                    <div className="rounded-lg bg-gray-50 p-3">
                                        <p className="text-xs text-gray-500">
                                            Capacity
                                        </p>
                                        <p className="mt-1 font-semibold text-gray-800">
                                            {facility.capacity || 'Not specified'}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs text-gray-500">
                                        {facility.unit}
                                    </span>

                                    <button
                                        disabled={!facility.active}
                                        onClick={() => openBookingForm(facility.id)}
                                        className={primaryButton}
                                    >
                                        <Plus size={15} />
                                        Book Facility
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={cardClass}>
                        <h3 className="mb-4 font-semibold text-gray-800">
                            Recent Bookings
                        </h3>

                        <div className="space-y-3">
                            {bookings
                                .filter((booking) =>
                                    filteredFacilities.some(
                                        (facility) =>
                                            facility.id === booking.facilityId
                                    )
                                )
                                .map(renderBookingDetails)}
                        </div>
                    </div>
                </div>
            )}

            {/* Booking approvals */}
            {activeTab === 'Booking Approvals' && (
                <div className={cardClass}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Booking Requests
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Record the required advance before approving requests.
                            </p>
                        </div>

                        <select
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
                            value={approvalFilter}
                            onChange={(e) => setApprovalFilter(e.target.value)}
                        >
                            <option>All</option>
                            <option>Pending Approval</option>
                            <option>Approved</option>
                            <option>Rejected</option>
                            <option>Cancelled</option>
                        </select>
                    </div>

                    <div className="mt-5 space-y-4">
                        {filteredApprovals.length ? (
                            filteredApprovals.map(renderBookingDetails)
                        ) : (
                            <p className="py-8 text-center text-sm text-gray-500">
                                No booking requests found.
                            </p>
                        )}
                    </div>
                </div>
            )}

            {/* Booking charges */}
            {activeTab === 'Booking Charges' && (
                <div className={cardClass}>
                    <h2 className="text-lg font-semibold text-gray-800">
                        Facility Charges
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Configure booking charges, advance amounts and security deposits.
                    </p>

                    <div className="mt-5 overflow-x-auto">
                        <table className="w-full min-w-[700px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-100 text-xs text-gray-500">
                                    <th className="p-3">Facility</th>
                                    <th className="p-3">Booking Charge</th>
                                    <th className="p-3">Advance</th>
                                    <th className="p-3">Deposit</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {facilities.map((facility) => (
                                    <tr
                                        key={facility.id}
                                        className="border-b border-gray-50"
                                    >
                                        <td className="p-3 font-medium text-gray-800">
                                            {facility.name}
                                        </td>

                                        <td className="p-3">
                                            {formatCurrency(facility.charge)}
                                        </td>

                                        <td className="p-3">
                                            {formatCurrency(facility.advance)}
                                        </td>

                                        <td className="p-3">
                                            {formatCurrency(facility.deposit)}
                                        </td>

                                        <td className="p-3">
                                            <span
                                                className={`rounded-full px-2.5 py-1 text-xs ${facility.active
                                                        ? 'bg-green-50 text-green-700'
                                                        : 'bg-gray-100 text-gray-500'
                                                    }`}
                                            >
                                                {facility.active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>

                                        <td className="p-3">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() =>
                                                        openFacilityForm(facility)
                                                    }
                                                    className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                                    aria-label="Edit facility"
                                                >
                                                    <Pencil size={15} />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        deleteFacility(facility.id)
                                                    }
                                                    className="rounded-lg border border-gray-200 p-2 text-red-500 hover:bg-red-50"
                                                    aria-label="Delete facility"
                                                >
                                                    <Trash2 size={15} />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        setFacilities((current) =>
                                                            current.map((item) =>
                                                                item.id === facility.id
                                                                    ? {
                                                                        ...item,
                                                                        active: !item.active,
                                                                    }
                                                                    : item
                                                            )
                                                        )
                                                    }
                                                    className={secondaryButton}
                                                >
                                                    {facility.active
                                                        ? 'Deactivate'
                                                        : 'Activate'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Availability calendar */}
            {activeTab === 'Availability Calendar' && (
                <div className={cardClass}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Availability Calendar
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                View facility booking dates and their approval status.
                            </p>
                        </div>

                        <select
                            className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
                            value={calendarFacility}
                            onChange={(e) => setCalendarFacility(e.target.value)}
                        >
                            <option value="all">All Facilities</option>

                            {facilities.map((facility) => (
                                <option key={facility.id} value={facility.id}>
                                    {facility.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                        <button
                            onClick={() => changeMonth(-1)}
                            className={secondaryButton}
                        >
                            <ChevronLeft size={16} />
                            Previous
                        </button>

                        <h3 className="font-semibold text-gray-800">
                            {monthName}
                        </h3>

                        <button
                            onClick={() => changeMonth(1)}
                            className={secondaryButton}
                        >
                            Next
                            <ChevronRight size={16} />
                        </button>
                    </div>

                    <div className="mt-5 grid grid-cols-7 gap-1 text-center">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
                            (day) => (
                                <div
                                    key={day}
                                    className="py-2 text-xs font-semibold text-gray-500"
                                >
                                    {day}
                                </div>
                            )
                        )}

                        {calendarCells.map((day, index) => {
                            const date = day
                                ? `${calendarDate.getFullYear()}-${String(
                                    calendarDate.getMonth() + 1
                                ).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                                : null;

                            const dayBookings = date
                                ? calendarBookings.filter(
                                    (booking) => booking.date === date
                                )
                                : [];

                            return (
                                <div
                                    key={index}
                                    className={`min-h-20 rounded-lg border p-1 text-left ${day
                                            ? 'border-gray-100 bg-white'
                                            : 'border-transparent'
                                        }`}
                                >
                                    {day && (
                                        <>
                                            <span className="text-xs font-medium text-gray-700">
                                                {day}
                                            </span>

                                            <div className="mt-1 space-y-1">
                                                {dayBookings.map((booking) => (
                                                    <button
                                                        key={booking.id}
                                                        onClick={() =>
                                                            setSelectedBooking(booking)
                                                        }
                                                        className={`block w-full truncate rounded px-1 py-1 text-left text-[10px] ${booking.status === 'Approved'
                                                                ? 'bg-green-100 text-green-800'
                                                                : booking.status === 'Pending Approval'
                                                                    ? 'bg-amber-100 text-amber-800'
                                                                    : 'bg-red-100 text-red-800'
                                                            }`}
                                                    >
                                                        {getFacility(booking.facilityId)?.name}
                                                    </button>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-4 text-xs text-gray-600">
                        <span className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded bg-green-200" />
                            Approved
                        </span>

                        <span className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded bg-amber-200" />
                            Pending Approval
                        </span>

                        <span className="flex items-center gap-2">
                            <span className="h-3 w-3 rounded bg-red-200" />
                            Rejected / Cancelled
                        </span>
                    </div>
                </div>
            )}

            {/* Booking modal */}
            {showBookingForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">
                                New Facility Booking
                            </h2>

                            <button onClick={() => setShowBookingForm(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={saveBooking} className="space-y-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Resident Name
                                </label>

                                <input
                                    required
                                    className={inputClass}
                                    placeholder="Enter resident name"
                                    value={bookingForm.resident}
                                    onChange={(e) =>
                                        setBookingForm({
                                            ...bookingForm,
                                            resident: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Flat Number
                                    </label>

                                    <input
                                        required
                                        className={inputClass}
                                        placeholder="e.g. A-101"
                                        value={bookingForm.flat}
                                        onChange={(e) =>
                                            setBookingForm({
                                                ...bookingForm,
                                                flat: e.target.value,
                                            })
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Facility
                                    </label>

                                    <select
                                        required
                                        className={inputClass}
                                        value={bookingForm.facilityId}
                                        onChange={(e) =>
                                            setBookingForm({
                                                ...bookingForm,
                                                facilityId: e.target.value,
                                                advancePaid: 0,
                                            })
                                        }
                                    >
                                        <option value="">Select facility</option>

                                        {facilities
                                            .filter((facility) => facility.active)
                                            .map((facility) => (
                                                <option
                                                    key={facility.id}
                                                    value={facility.id}
                                                >
                                                    {facility.name}
                                                </option>
                                            ))}
                                    </select>
                                </div>
                            </div>

                            {getFacility(bookingForm.facilityId) && (
                                <div className="rounded-lg bg-lotus-50 p-4">
                                    <p className="text-sm font-semibold text-lotus-800">
                                        Payment Summary
                                    </p>

                                    <div className="mt-2 flex justify-between text-sm">
                                        <span>Booking Charge</span>
                                        <span>
                                            {formatCurrency(
                                                getFacility(bookingForm.facilityId).charge
                                            )}
                                        </span>
                                    </div>

                                    <div className="mt-2 flex justify-between text-sm">
                                        <span>Required Advance</span>
                                        <span className="font-semibold">
                                            {formatCurrency(
                                                getFacility(bookingForm.facilityId).advance
                                            )}
                                        </span>
                                    </div>

                                    <div className="mt-2 flex justify-between text-sm">
                                        <span>Security Deposit</span>
                                        <span>
                                            {formatCurrency(
                                                getFacility(bookingForm.facilityId).deposit
                                            )}
                                        </span>
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Booking Date
                                    </label>

                                    <input
                                        required
                                        type="date"
                                        min={today}
                                        className={inputClass}
                                        value={bookingForm.date}
                                        onChange={(e) =>
                                            setBookingForm({
                                                ...bookingForm,
                                                date: e.target.value,
                                            })
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Number of Guests
                                    </label>

                                    <input
                                        required
                                        min="1"
                                        type="number"
                                        className={inputClass}
                                        value={bookingForm.guests}
                                        onChange={(e) =>
                                            setBookingForm({
                                                ...bookingForm,
                                                guests: e.target.value,
                                            })
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Start Time
                                    </label>

                                    <input
                                        required
                                        type="time"
                                        className={inputClass}
                                        value={bookingForm.startTime}
                                        onChange={(e) =>
                                            setBookingForm({
                                                ...bookingForm,
                                                startTime: e.target.value,
                                            })
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        End Time
                                    </label>

                                    <input
                                        required
                                        type="time"
                                        className={inputClass}
                                        value={bookingForm.endTime}
                                        onChange={(e) =>
                                            setBookingForm({
                                                ...bookingForm,
                                                endTime: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Booking Purpose
                                </label>

                                <textarea
                                    required
                                    rows={2}
                                    className={inputClass}
                                    placeholder="Describe the purpose of booking"
                                    value={bookingForm.purpose}
                                    onChange={(e) =>
                                        setBookingForm({
                                            ...bookingForm,
                                            purpose: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Advance Amount Received (₹)
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    className={inputClass}
                                    value={bookingForm.advancePaid}
                                    onChange={(e) =>
                                        setBookingForm({
                                            ...bookingForm,
                                            advancePaid: e.target.value,
                                        })
                                    }
                                />

                                <p className="mt-1 text-xs text-gray-500">
                                    Enter only the advance amount actually received and
                                    verified. The remaining advance can be recorded
                                    later from Booking Approvals.
                                </p>
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowBookingForm(false)}
                                    className={secondaryButton}
                                >
                                    Cancel
                                </button>

                                <button type="submit" className={primaryButton}>
                                    Submit Booking
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Facility form modal */}
            {showFacilityForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">
                                {editingFacilityId ? 'Edit Facility' : 'Add Facility'}
                            </h2>

                            <button onClick={() => setShowFacilityForm(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={saveFacility} className="space-y-4">
                            <input
                                required
                                className={inputClass}
                                placeholder="Facility name"
                                value={facilityForm.name}
                                onChange={(e) =>
                                    setFacilityForm({
                                        ...facilityForm,
                                        name: e.target.value,
                                    })
                                }
                            />

                            <select
                                className={inputClass}
                                value={facilityForm.category}
                                onChange={(e) =>
                                    setFacilityForm({
                                        ...facilityForm,
                                        category: e.target.value,
                                    })
                                }
                            >
                                <option>Clubhouse</option>
                                <option>Community Hall</option>
                                <option>Shared Facility</option>
                            </select>

                            <textarea
                                rows={2}
                                className={inputClass}
                                placeholder="Facility description"
                                value={facilityForm.description}
                                onChange={(e) =>
                                    setFacilityForm({
                                        ...facilityForm,
                                        description: e.target.value,
                                    })
                                }
                            />

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Booking Charge (₹)
                                    </label>

                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        className={inputClass}
                                        value={facilityForm.charge}
                                        onChange={(e) =>
                                            setFacilityForm({
                                                ...facilityForm,
                                                charge: e.target.value,
                                            })
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Advance Required (₹)
                                    </label>

                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        className={inputClass}
                                        value={facilityForm.advance}
                                        onChange={(e) =>
                                            setFacilityForm({
                                                ...facilityForm,
                                                advance: e.target.value,
                                            })
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Security Deposit (₹)
                                    </label>

                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        className={inputClass}
                                        value={facilityForm.deposit}
                                        onChange={(e) =>
                                            setFacilityForm({
                                                ...facilityForm,
                                                deposit: e.target.value,
                                            })
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Capacity
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        className={inputClass}
                                        value={facilityForm.capacity}
                                        onChange={(e) =>
                                            setFacilityForm({
                                                ...facilityForm,
                                                capacity: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                            </div>

                            <select
                                className={inputClass}
                                value={facilityForm.unit}
                                onChange={(e) =>
                                    setFacilityForm({
                                        ...facilityForm,
                                        unit: e.target.value,
                                    })
                                }
                            >
                                <option>Per booking</option>
                                <option>Per hour</option>
                                <option>Per session</option>
                                <option>Per day</option>
                            </select>

                            <label className="flex items-center gap-2 text-sm text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={facilityForm.active}
                                    onChange={(e) =>
                                        setFacilityForm({
                                            ...facilityForm,
                                            active: e.target.checked,
                                        })
                                    }
                                />
                                Facility is active and available for booking
                            </label>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowFacilityForm(false)}
                                    className={secondaryButton}
                                >
                                    Cancel
                                </button>

                                <button type="submit" className={primaryButton}>
                                    Save Facility
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Booking details modal */}
            {selectedBooking && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">
                                Booking Details
                            </h2>

                            <button onClick={() => setSelectedBooking(null)}>
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Facility</span>
                                <strong>
                                    {getFacility(selectedBooking.facilityId)?.name}
                                </strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Resident</span>
                                <strong>{selectedBooking.resident}</strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Flat</span>
                                <strong>{selectedBooking.flat}</strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Date</span>
                                <strong>{selectedBooking.date}</strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Time</span>
                                <strong>
                                    {selectedBooking.startTime} – {selectedBooking.endTime}
                                </strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Purpose</span>
                                <strong>{selectedBooking.purpose}</strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Booking Charge</span>
                                <strong>
                                    {formatCurrency(getBookingTotal(selectedBooking))}
                                </strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Advance Paid</span>
                                <strong>
                                    {formatCurrency(selectedBooking.advancePaid)}
                                </strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Required Advance</span>
                                <strong>
                                    {formatCurrency(
                                        getFacility(selectedBooking.facilityId)?.advance || 0
                                    )}
                                </strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Remaining Balance</span>
                                <strong>
                                    {formatCurrency(getRemaining(selectedBooking))}
                                </strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Payment Status</span>
                                <strong>{selectedBooking.paymentStatus}</strong>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Booking Status</span>
                                <strong>{selectedBooking.status}</strong>
                            </div>
                        </div>

                        {selectedBooking.status === 'Pending Approval' &&
                            selectedBooking.advancePaid <
                            (getFacility(selectedBooking.facilityId)?.advance || 0) && (
                                <button
                                    onClick={() =>
                                        recordAdvancePayment(selectedBooking)
                                    }
                                    className={`${primaryButton} mt-5 w-full`}
                                >
                                    <IndianRupee size={15} />
                                    Record Advance
                                </button>
                            )}

                        <button
                            onClick={() => setSelectedBooking(null)}
                            className={`${primaryButton} mt-3 w-full`}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default FacilityBooking;