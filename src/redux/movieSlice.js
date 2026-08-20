import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const fetchPopularMovies = createAsyncThunk(
  'movies/fetchPopular',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
      return response.data.results;
    } catch (error) {
      return rejectWithValue(error.response.data.status_message || 'Failed to fetch movies');
    }
  }
);

export const searchMovies = createAsyncThunk(
  'movies/search',
  async (query, { rejectWithValue }) => {
    if (!query) return [];
    try {
      const response = await axios.get(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
      return response.data.results;
    } catch (error) {
      return rejectWithValue(error.response.data.status_message || 'Search failed');
    }
  }
);

export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchDetails',
  async (movieId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.status_message || 'Failed to fetch details');
    }
  }
);

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    movies: [
      {
        id: 1,
        title: "Sample Movie: Inception",
        release_date: "2010-07-16",
        poster_path: "/oYuSwwAIgoDzi70jFe7KfeLQ97k.jpg",
        overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        vote_average: 8.8,
        tagline: "Your mind is the scene of the crime.",
        runtime: 148,
        genres: [{id: 1, name: "Sci-Fi"}, {id: 2, name: "Action"}]
      },
      {
        id: 2,
        title: "Sample Movie: Interstellar",
        release_date: "2014-11-05",
        poster_path: "/gEU2QniE6EwfVDxvS92xs9ow3vT.jpg",
        overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.",
        vote_average: 8.6,
        tagline: "Mankind was born on Earth. It was never meant to die here.",
        runtime: 169,
        genres: [{id: 1, name: "Adventure"}, {id: 2, name: "Drama"}]
      }
    ],
    searchResults: [],
    selectedMovie: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
    },
    addCustomMovie: (state, action) => {
      state.movies = [action.payload, ...state.movies];
    }
  },
  extraReducers: (builder) => {
    builder
      // Popular Movies
      .addCase(fetchPopularMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload;
      })
      .addCase(fetchPopularMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Search
      .addCase(searchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Details
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedMovie = action.payload;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedMovie, addCustomMovie } = movieSlice.actions;
export default movieSlice.reducer;
