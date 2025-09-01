import React, { useEffect, useState } from 'react'
import './player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const {id} = useParams();

  const nevi_gate = useNavigate()

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  })

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMzY5MTE5ZGFlZGE3ZDk4YzMyZWVlNDAwOTJhZjM5OSIsIm5iZiI6MTc1NTI4OTYyOS40Njg5OTk5LCJzdWIiOiI2ODlmOTgxZDRjOTE1OWNkOTRlYTgxOTIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.eTJ9byYpfrwO62y_fSc-Ceb5ZzBWHvPQr61k5EsMCEs'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          const video = res.results[0];
          setApiData({
            name: video.name,
            key: video.key,
            published_at: video.published_at,
            typeof: video.type, // correct property is "type" not "typeof"
          })
        }
      })
      .catch(err => console.error(err));
  }, [])

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="back" onClick={()=>{
        nevi_gate(-1)
      }} />
      {apiData.key ? (
        <iframe
          width='90%'
          height='60%'
          src={`https://www.youtube.com/embed/${apiData.key}`}
          title='trailer'
          frameBorder='0'
          allowFullScreen
        ></iframe>
      ) : (
        <p>Loading trailer...</p>
      )}

      <div className="player_info">
        <p>{apiData.published_at}</p>
        <p>{apiData.name}</p>
        <p>{apiData.typeof}</p>
      </div>
    </div>
  )
}

export default Player
