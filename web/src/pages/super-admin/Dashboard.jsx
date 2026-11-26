
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

import { Badge } from '@/components/ui/badge';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import {
    Building2,
    Users,
    CreditCard,
    IndianRupee,
    TrendingUp,
    ArrowUpRight,
} from 'lucide-react';

const stats = [
    {
        title: 'Total Societies',
        value: '125',
        change: '+12 this month',
        icon: Building2,
    },
    {
        title: 'Total Residents',
        value: '8,450',
        change: '+320 this month',
        icon: Users,
    },
    {
        title: 'Active Subscriptions',
        value: '98',
        change: '78.4% of societies',
        icon: CreditCard,
    },
    {
        title: 'Total Revenue',
        value: '₹2,50,000',
        change: 'Subscription revenue',
        icon: IndianRupee,
    },
];

const societies = [
    {
        name: 'Green Valley Residency',
        location: 'Ahmedabad, Gujarat',
        flats: 120,
        status: 'Active',
    },
    {
        name: 'Sunshine Heights',
        location: 'Surat, Gujarat',
        flats: 85,
        status: 'Active',
    },
    {
        name: 'Royal Enclave',
        location: 'Vadodara, Gujarat',
        flats: 150,
        status: 'Pending',
    },
    {
        name: 'Palm Residency',
        location: 'Rajkot, Gujarat',
        flats: 96,
        status: 'Active',
    },
];

function Dashboard() {
    return (
        <div className="space-y-8">

            {/* Page Heading */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Dashboard Overview
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Monitor your societies and platform performance.
                    </p>
                </div>

                <Badge variant="outline" className="w-fit gap-1">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Platform Overview
                </Badge>
            </div>

            {/* Summary Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Card key={item.title} className="rounded-xl shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardDescription className="font-medium">
                                    {item.title}
                                </CardDescription>

                                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                    <Icon className="h-5 w-5" />
                                </div>
                            </CardHeader>

                            <CardContent>
                                <div className="text-2xl font-bold tracking-tight">
                                    {item.value}
                                </div>

                                <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                                    <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
                                    {item.change}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Recent Societies Table */}
            <Card className="rounded-xl shadow-sm">
                <CardHeader>
                    <CardTitle>Recent Societies</CardTitle>
                    <CardDescription>
                        Recently registered housing societies on your platform.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Society Name</TableHead>
                                    <TableHead>Location</TableHead>
                                    <TableHead>Total Flats</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {societies.map((society) => (
                                    <TableRow key={society.name}>
                                        <TableCell className="font-medium">
                                            {society.name}
                                        </TableCell>

                                        <TableCell>{society.location}</TableCell>

                                        <TableCell>{society.flats}</TableCell>

                                        <TableCell>
                                            <Badge
                                                variant={
                                                    society.status === 'Active'
                                                        ? 'default'
                                                        : 'secondary'
                                                }
                                            >
                                                {society.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

        </div>
    );
}

export default Dashboard;
