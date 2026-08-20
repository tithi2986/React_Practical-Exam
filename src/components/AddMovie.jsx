import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addCustomMovie } from '../redux/movieSlice';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';

const AddMovie = () => {
  const [formData, setFormData] = useState({ title: '', release_date: '', overview: '', poster_path: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addCustomMovie({ ...formData, id: Date.now(), }));
    navigate('/');
  };

  return (
    <Container className="py-4 py-md-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <div className="page-header">
            <h1 className="page-title">Add Movie</h1>
          </div>
          <Card className="simple-card">
            <Card.Body className="p-4">
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Movie Title</Form.Label>
                  <Form.Control type="text" name="title" placeholder="Enter movie title" value={formData.title} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Release Date</Form.Label>
                  <Form.Control type="date" name="release_date" value={formData.release_date} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Poster URL <span className="text-secondary fw-normal">(optional)</span></Form.Label>
                  <Form.Control type="url" name="poster_path"  value={formData.poster_path} onChange={handleChange} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Overview</Form.Label>
                  <Form.Control as="textarea" rows={4} name="overview" placeholder="Write a short movie description..." value={formData.overview} onChange={handleChange} required />
                </Form.Group>
                <div className="d-flex gap-2">
                  <Button variant="primary" type="submit">Add Movie</Button>
                  <Button variant="light" type="button" onClick={() => navigate(-1)}>Cancel</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddMovie;
