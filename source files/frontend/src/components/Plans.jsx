import React from 'react'
import { Card, Button } from 'react-bootstrap'

function Plans() {
  return (
    <div>
      <h2>Plans & Add-ons</h2>
      <div className="d-flex gap-3 flex-wrap">
        <Card style={{ width: '18rem' }}>
          <Card.Body>
            <Card.Title>Basic Plan</Card.Title>
            <Card.Text>Free plan with limited features.</Card.Text>
            <Button variant="primary">Select</Button>
          </Card.Body>
        </Card>
        <Card style={{ width: '18rem' }}>
          <Card.Body>
            <Card.Title>Premium Plan</Card.Title>
            <Card.Text>Access all features with premium support.</Card.Text>
            <Button variant="success">Select</Button>
          </Card.Body>
        </Card>
      </div>
    </div>
  )
}

export default Plans
