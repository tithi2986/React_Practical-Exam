import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const Navigation = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Navbar expand="lg" sticky="top" className="app-navbar py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-mark fw-bold">
          MOVIE<span>LAB</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto ms-lg-4">
            <Nav.Link as={Link} to="/">Popular</Nav.Link>
            <Nav.Link as={Link} to="/search">Search</Nav.Link>
            <Nav.Link as={Link} to="/add-movie">Add Movie</Nav.Link>
            {isAuthenticated && <Nav.Link as={Link} to="/profile">Profile</Nav.Link>}
          </Nav>
          <Nav className="align-items-lg-center gap-lg-2">
            {isAuthenticated ? (
              <>
                <Navbar.Text className="nav-user text-secondary me-lg-2">Hi, {user.name}</Navbar.Text>
                <Button variant="outline-secondary" size="sm" onClick={handleLogout}>Sign Out</Button>
              </>
            ) : (
              <Button variant="primary" size="sm" as={Link} to="/login">Sign In</Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
