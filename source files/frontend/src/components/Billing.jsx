import React from 'react'
import { Form, Button } from 'react-bootstrap'

function Billing() {
  return (
    <div>
      <h2>Billing & Invoices</h2>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Card Number</Form.Label>
          <Form.Control type="text" placeholder="Enter card number" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Expiry</Form.Label>
          <Form.Control type="text" placeholder="MM/YY" />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>CVV</Form.Label>
          <Form.Control type="password" placeholder="CVV" />
        </Form.Group>
        <Button variant="primary">Update Billing</Button>
      </Form>
    </div>
  )
}

export default Billing
