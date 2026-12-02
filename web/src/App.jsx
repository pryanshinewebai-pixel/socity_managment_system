
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SuperAdminLogin from './pages/SuperAdminLogin';
import SuperAdminLayout from './layouts/SuperAdminLayout';
import Dashboard from './pages/super-admin/Dashboard';
import Societies from './pages/super-admin/Societies';
import SocietyDetails from './pages/super-admin/SocietyDetails';
import Admins from './pages/super-admin/Admins';
import SocietyAdminLogin from './pages/society-admin/SocietyAdminLogin';
import SocietyAdminDashboard from './pages/society-admin/Dashboard';
import SocietyAdminLayout from './layouts/SocietyAdminLayout';
import SocietyAdminSocietyDetails from './pages/society-admin/SocietyDetails';
import Residents from './pages/society-admin/Residents';
import Maintenance from './pages/society-admin/Maintenance';
import Expenses from './pages/society-admin/Expenses';
import Complaints from './pages/society-admin/Complaints';
import Visitors from './pages/society-admin/Visitors';
import Meetings from './pages/society-admin/Meetings';
import FacilityBooking from './pages/society-admin/FacilityBooking';
import AccountingBilling from "@/pages/society-admin/AccountingBilling";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/super-admin/login" element={<SuperAdminLogin />} />


        <Route path="/super-admin" element={<SuperAdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="societies" element={<Societies />} />
          <Route path="societies/:id" element={<SocietyDetails />} />
          <Route path="admins" element={<Admins />} />

        </Route>

        <Route
          path="/admin/login"
          element={<SocietyAdminLogin />}
        />

        <Route path="/admin" element={<SocietyAdminLayout />}>
          <Route path="dashboard" element={<SocietyAdminDashboard />} />
          <Route path="society" element={<SocietyAdminSocietyDetails />} />
          <Route path="residents" element={<Residents />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="visitors" element={<Visitors />} />
          <Route path="meetings" element={<Meetings />} />
          <Route path="facility-booking" element={<FacilityBooking />} />
          <Route path="accounting-billing" element={<AccountingBilling />} />
        </Route>

        <Route path="*" element={<Navigate to="/super-admin/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
