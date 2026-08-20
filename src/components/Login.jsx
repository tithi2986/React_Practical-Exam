import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../redux/authSlice';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card } from 'react-bootstrap';

const Login = () => {
  const [name, setName] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch(login({ name: name.trim() }));
      navigate('/');
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center py-5" style={{ minHeight: '78vh' }}>
      <Card className="simple-card auth-card">
        <Card.Body className="p-4 p-md-5">
          <h1 className="h3 fw-bold mb-2">Sign In</h1>
          <p className="text-secondary mb-4">Enter your name to continue to MovieLab.</p>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Your Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
            </Form.Group>
            <Button variant="primary" type="submit" className="w-100 py-2">Sign In</Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
