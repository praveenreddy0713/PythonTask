import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap'

function UserProfile() {
  const [user, setUser] = useState({ email: '', first_name: '', last_name: '', password: '' })

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://127.0.0.1:5000/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    })
    if (res.ok) {
      alert('User created!')
      setUser({ email: '', first_name: '', last_name: '', password: '' })
    } else {
      alert('Error creating user')
    }
  }

  return (
    <div>
      <h2>User Profile</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control name="email" value={user.email} onChange={handleChange} type="email" placeholder="Enter email" required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>First Name</Form.Label>
          <Form.Control name="first_name" value={user.first_name} onChange={handleChange} type="text" placeholder="First name" required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Last Name</Form.Label>
          <Form.Control name="last_name" value={user.last_name} onChange={handleChange} type="text" placeholder="Last name" required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control name="password" value={user.password} onChange={handleChange} type="password" placeholder="Password" required />
        </Form.Group>
        <Button variant="primary" type="submit">Save</Button>
      </Form>
    </div>
  )
}

export default UserProfile
