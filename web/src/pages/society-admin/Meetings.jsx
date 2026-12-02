
import { useMemo, useState } from 'react';
import {
    CalendarDays,
    Plus,
    ClipboardList,
    FileText,
    Vote,
    BarChart3,
    Clock,
    MapPin,
    Users,
    Trash2,
    Eye,
    CheckCircle2,
    X,
} from 'lucide-react';

const initialMeetings = [
    {
        id: 1,
        title: 'Monthly Society Meeting',
        type: 'General Meeting',
        date: '2026-12-10',
        time: '18:00',
        venue: 'Society Clubhouse',
        description: 'Discussion about monthly maintenance and society updates.',
        agenda: ['Maintenance collection', 'Security arrangements'],
        minutes: '',
        decisions: '',
        actionItems: '',
        status: 'Scheduled',
    },
    {
        id: 2,
        title: 'Maintenance Committee Meeting',
        type: 'Committee Meeting',
        date: '2026-12-15',
        time: '17:00',
        venue: 'Office Room',
        description: 'Review maintenance expenses and pending work.',
        agenda: ['Expense review'],
        minutes: '',
        decisions: '',
        actionItems: '',
        status: 'Scheduled',
    },
];

const initialPolls = [
    {
        id: 1,
        question: 'Should the society install CCTV cameras in the parking area?',
        options: [
            { id: 1, text: 'Yes', votes: 18 },
            { id: 2, text: 'No', votes: 5 },
            { id: 3, text: 'Need more information', votes: 3 },
        ],
        deadline: '2026-12-20',
        status: 'Open',
    },
];

const tabs = [
    { name: 'Meetings', icon: CalendarDays },
    { name: 'Agenda', icon: ClipboardList },
    { name: 'Minutes', icon: FileText },
    { name: 'Polls & Voting', icon: Vote },
    { name: 'Results', icon: BarChart3 },
];

function Meetings() {
    const [activeTab, setActiveTab] = useState('Meetings');
    const [meetings, setMeetings] = useState(initialMeetings);
    const [polls, setPolls] = useState(initialPolls);

    const [showMeetingForm, setShowMeetingForm] = useState(false);
    const [editingMeetingId, setEditingMeetingId] = useState(null);
    const [selectedMeetingId, setSelectedMeetingId] = useState(1);
    const [agendaInput, setAgendaInput] = useState('');
    const [selectedPollId, setSelectedPollId] = useState(1);
    const [newPollOption, setNewPollOption] = useState('');
    const [showPollForm, setShowPollForm] = useState(false);

    const [meetingForm, setMeetingForm] = useState({
        title: '',
        type: 'General Meeting',
        date: '',
        time: '',
        venue: '',
        description: '',
    });

    const [pollForm, setPollForm] = useState({
        question: '',
        options: ['', ''],
        deadline: '',
    });

    const selectedMeeting = meetings.find(
        (meeting) => meeting.id === selectedMeetingId
    );

    const selectedPoll = polls.find(
        (poll) => poll.id === selectedPollId
    );

    const upcomingMeetings = useMemo(
        () => meetings.filter((meeting) => meeting.status === 'Scheduled'),
        [meetings]
    );

    const updateMeeting = (id, updates) => {
        setMeetings((current) =>
            current.map((meeting) =>
                meeting.id === id ? { ...meeting, ...updates } : meeting
            )
        );
    };

    const openNewMeetingForm = () => {
        setEditingMeetingId(null);
        setMeetingForm({
            title: '',
            type: 'General Meeting',
            date: '',
            time: '',
            venue: '',
            description: '',
        });
        setShowMeetingForm(true);
    };

    const openEditMeetingForm = (meeting) => {
        setEditingMeetingId(meeting.id);
        setMeetingForm({
            title: meeting.title,
            type: meeting.type,
            date: meeting.date,
            time: meeting.time,
            venue: meeting.venue,
            description: meeting.description,
        });
        setShowMeetingForm(true);
    };

    const saveMeeting = (event) => {
        event.preventDefault();

        if (editingMeetingId) {
            updateMeeting(editingMeetingId, meetingForm);
        } else {
            const newMeeting = {
                id: Date.now(),
                ...meetingForm,
                agenda: [],
                minutes: '',
                decisions: '',
                actionItems: '',
                status: 'Scheduled',
            };

            setMeetings((current) => [...current, newMeeting]);
            setSelectedMeetingId(newMeeting.id);
        }

        setShowMeetingForm(false);
    };

    const deleteMeeting = (id) => {
        if (!window.confirm('Are you sure you want to delete this meeting?')) {
            return;
        }

        setMeetings((current) =>
            current.filter((meeting) => meeting.id !== id)
        );

        if (selectedMeetingId === id) {
            const remaining = meetings.filter((meeting) => meeting.id !== id);
            setSelectedMeetingId(remaining[0]?.id ?? null);
        }
    };

    const addAgendaItem = () => {
        if (!agendaInput.trim() || !selectedMeeting) return;

        updateMeeting(selectedMeeting.id, {
            agenda: [...selectedMeeting.agenda, agendaInput.trim()],
        });

        setAgendaInput('');
    };

    const deleteAgendaItem = (index) => {
        if (!selectedMeeting) return;

        updateMeeting(selectedMeeting.id, {
            agenda: selectedMeeting.agenda.filter((_, i) => i !== index),
        });
    };

    const addPollOption = () => {
        if (!newPollOption.trim()) return;

        setPollForm((current) => ({
            ...current,
            options: [...current.options, newPollOption.trim()],
        }));

        setNewPollOption('');
    };

    const savePoll = (event) => {
        event.preventDefault();

        const options = pollForm.options
            .map((option) => option.trim())
            .filter(Boolean);

        if (options.length < 2) {
            alert('Please add at least two voting options.');
            return;
        }

        const newPoll = {
            id: Date.now(),
            question: pollForm.question,
            options: options.map((text, index) => ({
                id: index + 1,
                text,
                votes: 0,
            })),
            deadline: pollForm.deadline,
            status: 'Open',
        };

        setPolls((current) => [...current, newPoll]);
        setSelectedPollId(newPoll.id);
        setPollForm({ question: '', options: ['', ''], deadline: '' });
        setShowPollForm(false);
    };

    const recordVote = (pollId, optionId) => {
        setPolls((current) =>
            current.map((poll) => {
                if (poll.id !== pollId || poll.status !== 'Open') return poll;

                return {
                    ...poll,
                    options: poll.options.map((option) =>
                        option.id === optionId
                            ? { ...option, votes: option.votes + 1 }
                            : option
                    ),
                };
            })
        );
    };

    const totalVotes = (poll) =>
        poll.options.reduce((sum, option) => sum + option.votes, 0);

    const closePoll = (pollId) => {
        setPolls((current) =>
            current.map((poll) =>
                poll.id === pollId ? { ...poll, status: 'Closed' } : poll
            )
        );
    };

    const inputClass =
        'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-lotus-500 focus:ring-2 focus:ring-lotus-100';

    const cardClass = 'rounded-xl border border-gray-100 bg-white p-5 shadow-sm';

    const buttonClass =
        'inline-flex items-center justify-center gap-2 rounded-lg bg-lotus-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-lotus-700';

    const secondaryButton =
        'inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50';

    return (
        <div className="space-y-6">
            {/* Page heading */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Meeting & Polls
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage society meetings, agendas, minutes and resident voting.
                    </p>
                </div>

                {activeTab === 'Meetings' && (
                    <button onClick={openNewMeetingForm} className={buttonClass}>
                        <Plus size={17} />
                        Schedule Meeting
                    </button>
                )}

                {activeTab === 'Polls & Voting' && (
                    <button
                        onClick={() => setShowPollForm(true)}
                        className={buttonClass}
                    >
                        <Plus size={17} />
                        Create Poll
                    </button>
                )}
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className={cardClass}>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Meetings</p>
                        <CalendarDays className="text-lotus-600" size={21} />
                    </div>
                    <p className="mt-3 text-2xl font-bold text-gray-800">
                        {meetings.length}
                    </p>
                </div>

                <div className={cardClass}>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Scheduled Meetings</p>
                        <Clock className="text-lotus-600" size={21} />
                    </div>
                    <p className="mt-3 text-2xl font-bold text-gray-800">
                        {upcomingMeetings.length}
                    </p>
                </div>

                <div className={cardClass}>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Polls</p>
                        <Vote className="text-lotus-600" size={21} />
                    </div>
                    <p className="mt-3 text-2xl font-bold text-gray-800">
                        {polls.length}
                    </p>
                </div>

                <div className={cardClass}>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Votes</p>
                        <Users className="text-lotus-600" size={21} />
                    </div>
                    <p className="mt-3 text-2xl font-bold text-gray-800">
                        {polls.reduce((sum, poll) => sum + totalVotes(poll), 0)}
                    </p>
                </div>
            </div>

            {/* Tabs */}
            <div className="overflow-x-auto border-b border-gray-200">
                <div className="flex min-w-max gap-6">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;

                        return (
                            <button
                                key={tab.name}
                                onClick={() => setActiveTab(tab.name)}
                                className={`flex items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium transition ${activeTab === tab.name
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

            {/* Meetings */}
            {activeTab === 'Meetings' && (
                <div className={cardClass}>
                    <h2 className="mb-4 text-lg font-semibold text-gray-800">
                        Society Meetings
                    </h2>

                    {meetings.length === 0 ? (
                        <p className="py-8 text-center text-sm text-gray-500">
                            No meetings scheduled yet.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {meetings.map((meeting) => (
                                <div
                                    key={meeting.id}
                                    className="rounded-xl border border-gray-100 p-4"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-semibold text-gray-800">
                                                    {meeting.title}
                                                </h3>
                                                <span className="rounded-full bg-lotus-50 px-2.5 py-1 text-xs font-medium text-lotus-700">
                                                    {meeting.type}
                                                </span>
                                            </div>

                                            <p className="mt-2 text-sm text-gray-500">
                                                {meeting.description}
                                            </p>

                                            <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <CalendarDays size={14} />
                                                    {meeting.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock size={14} />
                                                    {meeting.time}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin size={14} />
                                                    {meeting.venue}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                onClick={() => {
                                                    setSelectedMeetingId(meeting.id);
                                                    setActiveTab('Agenda');
                                                }}
                                                className={secondaryButton}
                                            >
                                                <Eye size={15} />
                                                View
                                            </button>

                                            <button
                                                onClick={() => openEditMeetingForm(meeting)}
                                                className={secondaryButton}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteMeeting(meeting.id)}
                                                className="rounded-lg border border-red-100 p-2.5 text-red-600 hover:bg-red-50"
                                                aria-label="Delete meeting"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Agenda */}
            {activeTab === 'Agenda' && (
                <div className={cardClass}>
                    <h2 className="text-lg font-semibold text-gray-800">
                        Meeting Agenda
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add discussion topics for a selected meeting.
                    </p>

                    <select
                        className={`${inputClass} mt-5`}
                        value={selectedMeetingId ?? ''}
                        onChange={(e) => setSelectedMeetingId(Number(e.target.value))}
                    >
                        {meetings.map((meeting) => (
                            <option key={meeting.id} value={meeting.id}>
                                {meeting.title}
                            </option>
                        ))}
                    </select>

                    {selectedMeeting && (
                        <>
                            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                                <input
                                    className={inputClass}
                                    placeholder="Enter an agenda topic..."
                                    value={agendaInput}
                                    onChange={(e) => setAgendaInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') addAgendaItem();
                                    }}
                                />
                                <button onClick={addAgendaItem} className={buttonClass}>
                                    <Plus size={16} />
                                    Add Topic
                                </button>
                            </div>

                            <div className="mt-5 space-y-3">
                                {selectedMeeting.agenda.length === 0 ? (
                                    <p className="py-6 text-center text-sm text-gray-500">
                                        No agenda topics added.
                                    </p>
                                ) : (
                                    selectedMeeting.agenda.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 p-3"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lotus-100 text-xs font-semibold text-lotus-700">
                                                    {index + 1}
                                                </span>
                                                <span className="text-sm text-gray-700">{item}</span>
                                            </div>

                                            <button
                                                onClick={() => deleteAgendaItem(index)}
                                                className="text-red-500 hover:text-red-700"
                                                aria-label="Delete agenda topic"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </>
                    )}

                    {!selectedMeeting && (
                        <p className="mt-5 text-sm text-gray-500">
                            Create a meeting first to add its agenda.
                        </p>
                    )}
                </div>
            )}

            {/* Minutes */}
            {activeTab === 'Minutes' && (
                <div className={cardClass}>
                    <h2 className="text-lg font-semibold text-gray-800">
                        Meeting Minutes
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Record discussions, decisions and assigned action items.
                    </p>

                    <select
                        className={`${inputClass} mt-5`}
                        value={selectedMeetingId ?? ''}
                        onChange={(e) => setSelectedMeetingId(Number(e.target.value))}
                    >
                        {meetings.map((meeting) => (
                            <option key={meeting.id} value={meeting.id}>
                                {meeting.title}
                            </option>
                        ))}
                    </select>

                    {selectedMeeting && (
                        <form
                            className="mt-5 space-y-4"
                            onSubmit={(e) => {
                                e.preventDefault();
                                updateMeeting(selectedMeeting.id, {
                                    minutes: e.target.minutes.value,
                                    decisions: e.target.decisions.value,
                                    actionItems: e.target.actionItems.value,
                                    status: 'Completed',
                                });
                                alert('Meeting minutes saved successfully.');
                            }}
                        >
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Meeting Discussion / Minutes
                                </label>
                                <textarea
                                    name="minutes"
                                    rows={4}
                                    defaultValue={selectedMeeting.minutes}
                                    className={inputClass}
                                    placeholder="Write the main points discussed..."
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Decisions Taken
                                </label>
                                <textarea
                                    name="decisions"
                                    rows={3}
                                    defaultValue={selectedMeeting.decisions}
                                    className={inputClass}
                                    placeholder="Record the decisions made..."
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Action Items & Responsible Person
                                </label>
                                <textarea
                                    name="actionItems"
                                    rows={3}
                                    defaultValue={selectedMeeting.actionItems}
                                    className={inputClass}
                                    placeholder="Mention tasks and responsible persons..."
                                />
                            </div>

                            <button type="submit" className={buttonClass}>
                                <CheckCircle2 size={16} />
                                Save Minutes
                            </button>
                        </form>
                    )}

                    {!selectedMeeting && (
                        <p className="mt-5 text-sm text-gray-500">
                            Create a meeting first to record minutes.
                        </p>
                    )}
                </div>
            )}

            {/* Polls */}
            {activeTab === 'Polls & Voting' && (
                <div className={cardClass}>
                    <h2 className="mb-4 text-lg font-semibold text-gray-800">
                        Resident Polls
                    </h2>

                    {polls.length === 0 ? (
                        <p className="py-8 text-center text-sm text-gray-500">
                            No polls created yet.
                        </p>
                    ) : (
                        <div className="space-y-5">
                            {polls.map((poll) => (
                                <div
                                    key={poll.id}
                                    className="rounded-xl border border-gray-100 p-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-semibold text-gray-800">
                                            {poll.question}
                                        </h3>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${poll.status === 'Open'
                                                    ? 'bg-green-50 text-green-700'
                                                    : 'bg-gray-100 text-gray-600'
                                                }`}
                                        >
                                            {poll.status}
                                        </span>
                                    </div>

                                    <p className="mt-2 text-xs text-gray-500">
                                        Deadline: {poll.deadline || 'Not specified'} ·{' '}
                                        {totalVotes(poll)} votes
                                    </p>

                                    <div className="mt-4 space-y-2">
                                        {poll.options.map((option) => (
                                            <button
                                                key={option.id}
                                                disabled={poll.status !== 'Open'}
                                                onClick={() => recordVote(poll.id, option.id)}
                                                className="flex w-full items-center justify-between rounded-lg border border-gray-200 p-3 text-left text-sm hover:border-lotus-400 hover:bg-lotus-50 disabled:cursor-not-allowed disabled:opacity-70"
                                            >
                                                <span>{option.text}</span>
                                                <span className="text-xs text-gray-500">
                                                    {option.votes} votes
                                                </span>
                                            </button>
                                        ))}
                                    </div>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedPollId(poll.id);
                                                setActiveTab('Results');
                                            }}
                                            className={secondaryButton}
                                        >
                                            <BarChart3 size={15} />
                                            View Results
                                        </button>

                                        {poll.status === 'Open' && (
                                            <button
                                                onClick={() => closePoll(poll.id)}
                                                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                            >
                                                Close Poll
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Results */}
            {activeTab === 'Results' && (
                <div className={cardClass}>
                    <h2 className="text-lg font-semibold text-gray-800">
                        Voting Results
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Review resident votes for each poll.
                    </p>

                    <select
                        className={`${inputClass} mt-5`}
                        value={selectedPollId ?? ''}
                        onChange={(e) => setSelectedPollId(Number(e.target.value))}
                    >
                        {polls.map((poll) => (
                            <option key={poll.id} value={poll.id}>
                                {poll.question}
                            </option>
                        ))}
                    </select>

                    {selectedPoll && (
                        <div className="mt-6">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="font-semibold text-gray-800">
                                    {selectedPoll.question}
                                </h3>
                                <span className="text-sm text-gray-500">
                                    Total votes: {totalVotes(selectedPoll)}
                                </span>
                            </div>

                            <div className="mt-5 space-y-5">
                                {selectedPoll.options.map((option) => {
                                    const total = totalVotes(selectedPoll);
                                    const percentage =
                                        total === 0 ? 0 : (option.votes / total) * 100;

                                    return (
                                        <div key={option.id}>
                                            <div className="mb-2 flex justify-between text-sm">
                                                <span className="font-medium text-gray-700">
                                                    {option.text}
                                                </span>
                                                <span className="text-gray-500">
                                                    {option.votes} votes · {percentage.toFixed(1)}%
                                                </span>
                                            </div>

                                            <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                                                <div
                                                    className="h-full rounded-full bg-lotus-500 transition-all"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {totalVotes(selectedPoll) > 0 && (
                                <div className="mt-6 rounded-lg bg-lotus-50 p-4">
                                    <p className="text-sm font-semibold text-lotus-800">
                                        Leading Option
                                    </p>
                                    <p className="mt-1 text-sm text-lotus-700">
                                        {
                                            [...selectedPoll.options].sort(
                                                (a, b) => b.votes - a.votes
                                            )[0].text
                                        }
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {!selectedPoll && (
                        <p className="mt-5 text-sm text-gray-500">
                            Create a poll first to view results.
                        </p>
                    )}
                </div>
            )}

            {/* Meeting form modal */}
            {showMeetingForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">
                                {editingMeetingId ? 'Edit Meeting' : 'Schedule New Meeting'}
                            </h2>
                            <button
                                onClick={() => setShowMeetingForm(false)}
                                className="text-gray-500 hover:text-gray-800"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={saveMeeting} className="space-y-4">
                            <input
                                required
                                className={inputClass}
                                placeholder="Meeting title"
                                value={meetingForm.title}
                                onChange={(e) =>
                                    setMeetingForm({ ...meetingForm, title: e.target.value })
                                }
                            />

                            <select
                                className={inputClass}
                                value={meetingForm.type}
                                onChange={(e) =>
                                    setMeetingForm({ ...meetingForm, type: e.target.value })
                                }
                            >
                                <option>General Meeting</option>
                                <option>Committee Meeting</option>
                                <option>Emergency Meeting</option>
                                <option>Annual General Meeting</option>
                            </select>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <input
                                    required
                                    type="date"
                                    className={inputClass}
                                    value={meetingForm.date}
                                    onChange={(e) =>
                                        setMeetingForm({ ...meetingForm, date: e.target.value })
                                    }
                                />

                                <input
                                    required
                                    type="time"
                                    className={inputClass}
                                    value={meetingForm.time}
                                    onChange={(e) =>
                                        setMeetingForm({ ...meetingForm, time: e.target.value })
                                    }
                                />
                            </div>

                            <input
                                required
                                className={inputClass}
                                placeholder="Meeting venue"
                                value={meetingForm.venue}
                                onChange={(e) =>
                                    setMeetingForm({ ...meetingForm, venue: e.target.value })
                                }
                            />

                            <textarea
                                rows={3}
                                className={inputClass}
                                placeholder="Meeting description"
                                value={meetingForm.description}
                                onChange={(e) =>
                                    setMeetingForm({
                                        ...meetingForm,
                                        description: e.target.value,
                                    })
                                }
                            />

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowMeetingForm(false)}
                                    className={secondaryButton}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className={buttonClass}>
                                    Save Meeting
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Poll form modal */}
            {showPollForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">
                                Create New Poll
                            </h2>
                            <button
                                onClick={() => setShowPollForm(false)}
                                className="text-gray-500 hover:text-gray-800"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={savePoll} className="space-y-4">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Poll Question
                                </label>
                                <textarea
                                    required
                                    rows={2}
                                    className={inputClass}
                                    placeholder="Enter your poll question..."
                                    value={pollForm.question}
                                    onChange={(e) =>
                                        setPollForm({ ...pollForm, question: e.target.value })
                                    }
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Voting Options
                                </label>

                                {pollForm.options.map((option, index) => (
                                    <div key={index} className="mb-2 flex gap-2">
                                        <input
                                            required
                                            className={inputClass}
                                            placeholder={`Option ${index + 1}`}
                                            value={option}
                                            onChange={(e) =>
                                                setPollForm((current) => ({
                                                    ...current,
                                                    options: current.options.map((item, i) =>
                                                        i === index ? e.target.value : item
                                                    ),
                                                }))
                                            }
                                        />

                                        {pollForm.options.length > 2 && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setPollForm((current) => ({
                                                        ...current,
                                                        options: current.options.filter(
                                                            (_, i) => i !== index
                                                        ),
                                                    }))
                                                }
                                                className="px-2 text-red-500"
                                                aria-label="Remove option"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        )}
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={() =>
                                        setPollForm((current) => ({
                                            ...current,
                                            options: [...current.options, ''],
                                        }))
                                    }
                                    className="mt-2 text-sm font-medium text-lotus-700"
                                >
                                    + Add another option
                                </button>
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Voting Deadline
                                </label>
                                <input
                                    required
                                    type="date"
                                    className={inputClass}
                                    value={pollForm.deadline}
                                    onChange={(e) =>
                                        setPollForm({ ...pollForm, deadline: e.target.value })
                                    }
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowPollForm(false)}
                                    className={secondaryButton}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className={buttonClass}>
                                    Create Poll
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Meetings;
