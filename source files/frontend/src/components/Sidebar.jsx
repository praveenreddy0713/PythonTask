import React from 'react'
import { Link } from 'react-router-dom'
import { Nav } from 'react-bootstrap'

function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: '250px' }}>
      <h4 className="mb-4">Dashboard</h4>
      <Nav className="flex-column">
        <Nav.Item>
          <Link to="/" className="nav-link text-white">User Profile</Link>
        </Nav.Item>
        <Nav.Item>
          <Link to="/notifications" className="nav-link text-white">Notifications</Link>
        </Nav.Item>
        <Nav.Item>
          <Link to="/billing" className="nav-link text-white">Billing & Invoices</Link>
        </Nav.Item>
        <Nav.Item>
          <Link to="/plans" className="nav-link text-white">Plans & Add-ons</Link>
        </Nav.Item>
      </Nav>
    </div>
  )
}

export default Sidebar
