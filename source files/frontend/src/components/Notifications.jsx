import React from 'react'
import { Form, Button } from 'react-bootstrap'

function Notifications() {
  return (
    <div>
      <h2>Notifications</h2>
      <Form>
        <Form.Check type="switch" label="Email Alerts" />
        <Form.Check type="switch" label="SMS Notifications" />
        <Button className="mt-3">Save</Button>
      </Form>
    </div>
  )
}

export default Notifications
