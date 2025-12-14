import { useEffect, useState } from 'react';
import axios from 'axios';
import Top10 from '../components/Top10';
import { TrophyIcon } from 'lucide-react';
export default function TopRatedMovies() {
  const [movies, setMovies] = useState([]);
  const [loading , setLoading] = useState(true);
  const token = localStorage.getItem("jwtToken"); 
  
  useEffect(()=>{
  async function fetchTopRatedMovies() {
    try {

      const res = await axios.get('http://localhost:5050/api/users/me/top-rated',{headers: {Authorization: `Bearer ${token}`}});
      setMovies(res.data);
      setLoading(false);

    } catch (err) {
      console.log(err);
    }
  }
  fetchTopRatedMovies();
  
  },[]);
  if(loading){
    return <div>Loading...</div>;
  }
  else if(movies.length===0){
    return <div>No top rated movies found.</div>;
  }
  else{
    return (
      <div className="min-h-screen flex flex-col items-center px-4 bg-black">
      <div className="w-full max-w-5xl mt-8">
  <div className="flex items-center gap-2">
    <TrophyIcon className="text-yellow-400 w-8 h-8" />
    <h1 className="text-white font-bold text-3xl">My Top 10</h1>
  </div>
  <p className="text-gray-400 mt-1">Your personal ranking of the greatest films</p>
</div>

      <Top10 movies={movies} />
    </div>
    );
  }
};