import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Navigation from './components/Navbar';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import MovieSearch from './components/MovieSearch';
import PrivateRoute from './components/PrivateRoute';
import Login from './components/Login';
import Profile from './components/Profile';
import AddMovie from './components/AddMovie';


function App() {
  return (
    <Router>
      <div className="App min-vh-100">
        <Navigation />
        <main className="py-4">
          <Routes>
            <Route path="/" element={<MovieList />} />
            <Route path="/search" element={<MovieSearch />} />
            <Route path="/add-movie" element={<AddMovie />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/profile" 
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } 
            />
            </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
