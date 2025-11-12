import './App.css';
import { Routes, Route } from "react-router-dom";

import Home from './Pages/Home';
import Register from "./Composants/Auth/Register";
import Login from "./Composants/Auth/Login";
import DashboardAdmin from "./Dashboard/Admin/DashboardAdmin";
import UsersCRUD from "./Dashboard/Admin/UsersCrud";
import AdminProfile from "./Dashboard/Admin/AdminProfile";
import PrivateRoute from './Composants/PrivateRoute';
import EditForm from './Dashboard/Admin/EditForm';
import CountUser from './Dashboard/Admin/CountByCountry';
import AdminDetails from './Dashboard/Admin/AdminDétails';
import UserDetails from './Dashboard/User/UserDetails';
import UserEditProfile from './Dashboard/User/EditProfile';
import ForgotPassword from './Composants/Auth/ForgotPassword';
import ResetPassword from './Composants/Auth/ResetPassword';
import OtherPlaces from './Pages/OtherPlaces';
import Map from './Pages/Map';
import AllUsersWithStats from './Dashboard/Admin/statistique';

function App() {
  return (
    <Routes>
      {/* Routes publiques */}
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
      <Route path='/reset-password' element={<ResetPassword />} />

      {/* Routes admin (role 1) */}
      <Route element={<PrivateRoute allowedRoles={[1]} />}>
        <Route path="/dashboard/admin" element={<DashboardAdmin />} />
        <Route path="/admin/users" element={<UsersCRUD />} />
        <Route path="/admin/edit-user/:id" element={<EditForm />} />
        <Route path="/admin/users/CountByCountry" element={<CountUser />} />
        <Route path="/admin/users/all/statistique" element={<AllUsersWithStats />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/details" element={<AdminDetails />} />
      </Route>

      {/* Routes user (role 0) */}
      <Route element={<PrivateRoute allowedRoles={[0]} />}>
        <Route path="/dashboard/user" element={<UserDetails />} />
        <Route path="/edit-profile" element={<UserEditProfile />} />
      </Route>

      {/* Routes accessibles par admin (1) et user (0) */}
      <Route element={<PrivateRoute allowedRoles={[0, 1]} />}>
        <Route path="other-places" element={<OtherPlaces />} />
        <Route path="/map" element={<Map />} />
      </Route>
    </Routes>
  );
}

export default App;
