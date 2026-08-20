import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, clearSelectedMovie } from '../redux/movieSlice';
import { toggleFavorite } from '../redux/authSlice';
import { Container, Row, Col, Badge, Button, Spinner, Alert, Image } from 'react-bootstrap';

const imageSrc = (path, size = 'original') => path?.startsWith('http') ? path : `https://image.tmdb.org/t/p/${size}${path}`;

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedMovie, movies, loading, error } = useSelector((state) => state.movies);
  const { isAuthenticated, favorites } = useSelector((state) => state.auth);
  const movie = selectedMovie || movies.find((m) => m.id.toString() === id);
  const isFavorite = movie && favorites.some((m) => m.id === movie.id);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
    return () => dispatch(clearSelectedMovie());
  }, [id, dispatch]);

  const handleFavoriteToggle = () => {
    if (!isAuthenticated) return navigate('/login');
    if (movie) dispatch(toggleFavorite(movie));
  };

  if (loading && !movie) {
    return <Container className="py-5 text-center"><Spinner animation="border" /></Container>;
  }

  if (error && !movie) {
    return <Container className="py-5"><Alert variant="danger">Error: {error}</Alert><Button variant="light" onClick={() => navigate(-1)}>Back</Button></Container>;
  }

  if (!movie) return null;

  return (
    <Container className="py-4 py-md-5">
      <Button variant="light" onClick={() => navigate(-1)} className="mb-4">← Back</Button>
      <Row className="g-4 g-lg-5">
        <Col lg={4}>
          <Image
            src={imageSrc(movie.poster_path)}
            alt={movie.title}
            className="details-poster"
            onError={(e) => { e.currentTarget.src = 'https://placehold.co/500x750?text=No+Image'; }}
          />
        </Col>
        <Col lg={8}>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-3 mb-3">
            <div>
              <h1 className="page-title mb-2">{movie.title}</h1>
              {movie.tagline && <p className="details-tagline mb-0">{movie.tagline}</p>}
            </div>
            <Button variant={isFavorite ? 'danger' : 'outline-primary'} onClick={handleFavoriteToggle}>
              {isFavorite ? '♥ Favorited' : '♡ Add Favorite'}
            </Button>
          </div>

          {movie.genres?.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mb-4">
              {movie.genres.map((genre) => <Badge key={genre.id} className="genre-badge px-3 py-2">{genre.name}</Badge>)}
            </div>
          )}

          <div className="details-box mb-4">
            <h2 className="h6 fw-bold mb-2">Overview</h2>
            <p className="text-secondary mb-0" style={{ lineHeight: 1.75 }}>{movie.overview || 'No overview available.'}</p>
          </div>

          <Row className="g-3 mb-4">
            <Col sm={4}><div className="details-box h-100"><div className="details-label mb-1">Release Date</div><div>{movie.release_date || 'N/A'}</div></div></Col>
            <Col sm={4}><div className="details-box h-100"><div className="details-label mb-1">Rating</div><div>{movie.vote_average != null ? `⭐ ${Number(movie.vote_average).toFixed(1)}/10` : 'N/A'}</div></div></Col>
            <Col sm={4}><div className="details-box h-100"><div className="details-label mb-1">Runtime</div><div>{movie.runtime ? `${movie.runtime} mins` : 'N/A'}</div></div></Col>
          </Row>

          {movie.credits?.cast?.length > 0 && (
            <div>
              <h2 className="h5 fw-bold mb-3">Top Cast</h2>
              <div className="d-flex flex-wrap gap-4">
                {movie.credits.cast.slice(0, 6).map((person) => (
                  <div key={person.id} className="text-center" style={{ width: 92 }}>
                    <Image
                      src={imageSrc(person.profile_path, 'w200')}
                      roundedCircle
                      className="cast-avatar mb-2"
                      onError={(e) => { e.currentTarget.src = 'https://placehold.co/100x100?text=Cast'; }}
                    />
                    <div className="small fw-semibold">{person.name}</div>
                    <div className="small text-secondary">{person.character}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default MovieDetails;
