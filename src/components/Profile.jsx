import React from 'react';
import { useSelector } from 'react-redux';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const posterSrc = (path) => path?.startsWith('http') ? path : `https://image.tmdb.org/t/p/w500${path}`;

const Profile = () => {
  const { user, favorites } = useSelector((state) => state.auth);

  return (
    <Container className="py-4 py-md-5">
      <div className="profile-hero mb-4">
        <h1 className="h3 fw-bold mb-1">Welcome, {user?.name}!</h1>
        <p className="text-secondary mb-0">Your saved favorite movies are shown below.</p>
      </div>

      <div className="page-header">
        <h2 className="page-title fs-4">My Favorites ({favorites.length})</h2>
      </div>

      <Row className="g-4">
        {favorites.length > 0 ? favorites.map((movie) => (
          <Col key={movie.id} xs={12} sm={6} md={4} lg={3}>
            <Card className="h-100 movie-card">
              <Card.Img variant="top" src={posterSrc(movie.poster_path)} alt={movie.title} onError={(e) => { e.currentTarget.src = 'https://placehold.co/500x750?text=No+Image'; }} />
              <Card.Body className="d-flex flex-column p-3">
                <Card.Title className="movie-title fw-semibold">{movie.title}</Card.Title>
                <Button as={Link} to={`/movie/${movie.id}`} variant="outline-primary" size="sm" className="mt-auto">View Details</Button>
              </Card.Body>
            </Card>
          </Col>
        )) : (
          <Col>
            <div className="empty-state">You haven't added any favorites yet. <Link to="/" className="text-primary">Browse popular movies</Link>.</div>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default Profile;
