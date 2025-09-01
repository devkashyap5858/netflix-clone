import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'


const TitleCards = ({title , category}) => {

  const[apiData,setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMzY5MTE5ZGFlZGE3ZDk4YzMyZWVlNDAwOTJhZjM5OSIsIm5iZiI6MTc1NTI4OTYyOS40Njg5OTk5LCJzdWIiOiI2ODlmOTgxZDRjOTE1OWNkOTRlYTgxOTIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.eTJ9byYpfrwO62y_fSc-Ceb5ZzBWHvPQr61k5EsMCEs'
  }
};

const handleWheel = (e)=>{
  e.preventDefault();
  cardsRef.current.scrollLeft += e.deltaY
}

  useEffect(() => {
  // ✅ Allowed categories
  const validCategories = ["now_playing", "popular", "top_rated", "upcoming"];

  // ✅ Agar galat category aayi to "now_playing" default kar de
  const endpoint = validCategories.includes(category) ? category : "now_playing";

  fetch(`https://api.themoviedb.org/3/movie/${endpoint}?language=en-US&page=1`, options)
    .then(res => {
      if (!res.ok) throw new Error("API Error: " + res.statusText);
      return res.json();
    })
    .then(res => {
      console.log("API Response:", res); // 👀 debug ke liye
      setApiData(res.results || []);
    })
    .catch(err => console.error("Fetch error:", err));
}, [category]);

  return (
    <div className='title_card'>
      <h2> {title?title:"Popular on Netflix"}</h2>
      <div className="card_list" ref={cardsRef}>
        {apiData.map((card,index)=>{
          return <Link to ={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+ card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards