import {
  configureStore,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import axios from "axios";

import { MY_API_KEY, TMDB_BASE_URL } from "../utils/constant";

const initialState = {
  movies: [],
  generesLoaded: false,
  genres: [],
};

export const getGenres = createAsyncThunk("netflix/genres", async () => {
  // Movie and TV genres use different ids, so load both lists
  const [movie, tv] = await Promise.all(
    ["movie", "tv"].map((kind) =>
      axios.get(`${TMDB_BASE_URL}/genre/${kind}/list?api_key=${MY_API_KEY}`)
    )
  );
  return [...movie.data.genres, ...tv.data.genres];
});



const arrayOfMovieData = (array, moviesArray, generes)=>{
  array.forEach((movie)=>{
    const moviesGenres = []
    movie.genre_ids.forEach((genre)=>{
      const name = generes.find(({id})=> id  === genre)
      if(name) moviesGenres.push(name.name)
    })
    if(movie.backdrop_path)
    moviesArray.push({
        id: movie.id,
        name: movie.name || movie.title || movie.original_name || movie.original_title,
        image: movie.backdrop_path,
        genres: moviesGenres.slice(0,2),
        overview: movie.overview,
        rating: movie.vote_average,
        year: (movie.release_date || movie.first_air_date || "").slice(0,4),
        mediaType: movie.media_type,
    })
  })
}

const getMovieData = async (api, genres, paging = false)=>{
  const moviesArray = []
  for(let i = 1; moviesArray.length < 80 && i < 10; i++){
     const {data: {results},} =  await axios.get(`${api}${paging ? `&page=${i}` : ""}`)
      arrayOfMovieData (results, moviesArray, genres)
  }
  return moviesArray
}


export const fetchMovies = createAsyncThunk("netflix/trending", async ({type}, myThunk)=>{
  const {netflix: {genres},} = myThunk.getState()
 return getMovieData(`${TMDB_BASE_URL}/trending/${type}/week?api_key=${MY_API_KEY}`, genres, true );
  // console.log(data)
})

const NetflixSlice = createSlice({
  name: "Netflix",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getGenres.fulfilled, (state, action) => {
      state.genres = action.payload;
      state.generesLoaded = true;
    });
    builder.addCase(fetchMovies.pending, (state) => {
      state.movies = [];
    });
    builder.addCase(fetchMovies.fulfilled, (state, action) => {
      state.movies = action.payload; 
    });
  },
});

export const store = configureStore({
  reducer: {
    netflix: NetflixSlice.reducer,
  },
});