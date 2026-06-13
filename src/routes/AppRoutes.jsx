import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Rider from "../pages/Rider";
import Driver from "../pages/Driver";
import History from "../pages/History";
import RoleSelection from "../pages/RoleSelection";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/rider" element={<Rider />} />
        <Route path="/driver" element={<Driver />} />
        <Route path="/history" element={<History />} />
        <Route
          path="/role-selection"
          element={<RoleSelection />}
        />
      </Routes>
    </BrowserRouter>
  );
}