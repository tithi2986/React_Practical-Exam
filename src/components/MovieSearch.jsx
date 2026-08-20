import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies } from '../redux/movieSlice';
import { Container, Row, Col, Card, Form, Button, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const posterSrc = (path) => path?.startsWith('http') ? path : `https://image.tmdb.org/t/p/w500${path}`;

const MovieSearch = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const { searchResults, loading } = useSelector((state) => state.movies);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) dispatch(searchMovies(query.trim()));
    }, 500);
    return () => clearTimeout(timer);
  }, [query, dispatch]);

  return (
    <Container className="py-4 py-md-5">
      <div className="page-header">
        <h1 className="page-title">Search Movies</h1>
        <p className="page-subtitle">Search by movie title.</p>
      </div>

      <Form className="search-wrap mb-4">
        <Form.Control
          type="search"
          placeholder="Type a movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </Form>

      {loading && query && <div className="mb-4 text-secondary"><Spinner animation="border" size="sm" className="me-2" />Searching...</div>}

      <Row className="g-4">
        {searchResults.map((movie) => (
          <Col key={movie.id} xs={12} sm={6} md={4} lg={3}>
            <Card className="h-100 movie-card">
              <Card.Img variant="top" src={posterSrc(movie.poster_path)} alt={movie.title} onError={(e) => { e.currentTarget.src = 'https://placehold.co/500x750?text=No+Image'; }} />
              <Card.Body className="d-flex flex-column p-3">
                <Card.Title className="movie-title fw-semibold mb-1">{movie.title}</Card.Title>
                <Card.Text className="movie-meta small mb-3">{movie.release_date?.split('-')[0] || 'Year unavailable'}</Card.Text>
                <Button as={Link} to={`/movie/${movie.id}`} variant="outline-primary" size="sm" className="mt-auto">View Details</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {query && !loading && searchResults.length === 0 && (
        <div className="empty-state mt-3">No movies found for “{query}”.</div>
      )}
    </Container>
  );
};

export default MovieSearch;
