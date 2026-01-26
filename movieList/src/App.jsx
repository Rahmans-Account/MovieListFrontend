import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Movies from "./Pages/Movies";
import Navbar from "./components/NavBar";
import "leaflet/dist/leaflet.css";
import Movie from "./Pages/Movie";
import MovieReviews from "./Pages/MovieReviews";
import UserReview from "./components/UserReview";
import MyTopRatedMovies from "./Pages/MyTopRatedMovies";
import MyReviews from "./Pages/MyReviews";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/movies",
    element: (
      <>
        <Navbar />
        <Movies />
      </>
    ),
  },
  {
    path: "/movie/:id",
    element: (
      <>
        <Navbar />
        <Movie />
        <UserReview />
        <MovieReviews />
      </>
    ),
  },
  {
    path:"/my-top-rated",
    element:(
      <>
      <Navbar/>
      <MyTopRatedMovies/>
      </>  
    )
  },
  {
    path: "/reviews", 
    element: (
      <>
        <Navbar />
        <MyReviews />
      </>
    ),
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
