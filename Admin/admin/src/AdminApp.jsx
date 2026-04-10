import { Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "./Dashboard"

import Videos from "./Videos"
import AdminSettings from "./AdminSettings"
import AdminLayout from "./AdminLayout"
import Parents from "./Parents"


function AdminApp() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin" />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="parents" element={<Parents />} />
        <Route path="videos" element={<Videos />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  )
}

export default AdminApp