import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import UserProfile from './components/UserProfile'
import Notifications from './components/Notifications'
import Billing from './components/Billing'
import Plans from './components/Plans'

function App() {
  return (
    <Router>
      <div className="d-flex">
        <Sidebar />
        <div className="content p-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<UserProfile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/plans" element={<Plans />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
