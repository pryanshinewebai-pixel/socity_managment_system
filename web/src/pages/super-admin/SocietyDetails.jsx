
import { useNavigate, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    Building2,
    MapPin,
    Users,
    Phone,
    Mail,
    FileText,
    Home,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

function SocietyDetails() {
    const navigate = useNavigate();
    const { id } = useParams();

    return (
        <div className="space-y-6">
            <Button
                variant="outline"
                onClick={() => navigate('/super-admin/societies')}
            >
                <ArrowLeft size={17} />
                Back to Societies
            </Button>

            <div>
                <h1 className="text-3xl font-bold text-gray-900">
                    Society Details
                </h1>
                <p className="mt-1 text-gray-500">
                    View and manage registered society information.
                </p>
            </div>

            <Card>
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-lotus-100 p-4 text-lotus-700">
                            <Building2 size={32} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Society #{id}</h2>
                            <p className="text-sm text-gray-500">Registered Society</p>
                        </div>
                    </div>

                    <Badge>Active</Badge>
                </CardContent>
            </Card>

            <div className="grid gap-5 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileText size={18} />
                            Registration Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div>
                            <p className="text-gray-500">Society ID</p>
                            <p className="font-medium">{id}</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Registration Number</p>
                            <p className="font-medium">To be connected</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MapPin size={18} />
                            Location Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div>
                            <p className="text-gray-500">Address</p>
                            <p className="font-medium">To be connected</p>
                        </div>
                        <div>
                            <p className="text-gray-500">City and State</p>
                            <p className="font-medium">To be connected</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Phone size={18} />
                            Contact Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div>
                            <p className="text-gray-500">Phone Number</p>
                            <p className="font-medium">To be connected</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Email Address</p>
                            <p className="font-medium">To be connected</p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Home size={18} />
                            Society Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-gray-500">
                                <Building2 size={16} />
                                <span className="text-sm">Total Flats</span>
                            </div>
                            <p className="mt-2 text-2xl font-bold">--</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-2 text-gray-500">
                                <Users size={16} />
                                <span className="text-sm">Residents</span>
                            </div>
                            <p className="mt-2 text-2xl font-bold">--</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default SocietyDetails;
