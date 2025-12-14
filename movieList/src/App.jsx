import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Movies from "./Pages/Movies";
import Navbar from "./components/NavBar";
import "leaflet/dist/leaflet.css";
import Movie from "./Pages/Movie";
import UserReview from "./components/UserReview";
import TopRatedMovies from "./Pages/TopRatedMovies";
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
      </>
    ),
  },
  {
  path:"/top10",
  element :(
    <>
    <Navbar />
    <TopRatedMovies />
    </>
  ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
