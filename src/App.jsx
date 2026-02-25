import Layout from './Layout'
import Dashboard from './module/dashboard/pages/Dashboard'
import Employee from './module/employee/pages/Employee'
import Attendance from './module/attendace/pages/Attendance'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from 'sonner';

function App() {


  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="all-employee" element={<Employee />} />
          <Route path="attendance" element={<Attendance />} />
        </Route>
      </Routes>
        <Toaster position="top-right" />
    </Router>
  )
}

export default App
