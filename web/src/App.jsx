
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SuperAdminLogin from './pages/SuperAdminLogin';
import SuperAdminLayout from './layouts/SuperAdminLayout';
import Dashboard from './pages/super-admin/Dashboard';
import Societies from './pages/super-admin/Societies';
import SocietyDetails from './pages/super-admin/SocietyDetails';
import Admins from './pages/super-admin/Admins';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/super-admin/login" element={<SuperAdminLogin />} />

        <Route path="*" element={<Navigate to="/super-admin/login" replace />} />
        <Route path="/super-admin" element={<SuperAdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="societies" element={<Societies />} />
          <Route path="societies/:id" element={<SocietyDetails />} />
          <Route path="admins" element={<Admins />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
