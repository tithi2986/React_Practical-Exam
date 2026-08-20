import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPopularMovies } from '../redux/movieSlice';
import { Container, Row, Col, Card, Button, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const posterSrc = (path) => path?.startsWith('http') ? path : `https://image.tmdb.org/t/p/w500${path}`;

const MovieList = () => {
  const dispatch = useDispatch();
  const { movies, loading, error } = useSelector((state) => state.movies);

  useEffect(() => { dispatch(fetchPopularMovies()); }, [dispatch]);

  return (
    <Container className="py-4 py-md-5">
      <div className="page-header d-flex justify-content-between align-items-end gap-3">
        <div>
          <h1 className="page-title">Popular Movies</h1>
        </div>
        {loading && <Spinner animation="border" size="sm" />}
      </div>

      {error && <Alert variant="warning">Could not refresh movies: {error}</Alert>}

      <Row className="g-4">
        {movies.map((movie) => (
          <Col key={movie.id} xs={12} sm={6} md={4} lg={3}>
            <Card className="h-100 movie-card">
              <Card.Img
                variant="top"
                src={posterSrc(movie.poster_path)}
                alt={movie.title}
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/500x750?text=No+Image'; }}
              />
              <Card.Body className="d-flex flex-column p-3">
                <Card.Title className="movie-title fw-semibold mb-1">{movie.title}</Card.Title>
                <Card.Text className="movie-meta small mb-3">{movie.release_date?.split('-')[0] || 'Year unavailable'}</Card.Text>
                <Button as={Link} to={`/movie/${movie.id}`} variant="outline-primary" size="sm" className="mt-auto">
                  View Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MovieList;
