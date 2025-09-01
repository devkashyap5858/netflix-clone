import React, { useEffect } from 'react'
import Home from './pages/Home/Home'
import { Routes,Route, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
const App = () => {

  const navigate = useNavigate();

  useEffect(()=>{
    onAuthStateChanged(auth,async (user = "Logged out")=>{
      if(user){
        console.log("Logged In");
        navigate('/');
      }
      else{
        console.log("Logged out");
        navigate('/login');
      }

    })
  },[])
  return (
    <Routes>
      <Route path='/login' element = {<Login/>}/>
      <Route path='/' element = {<Home/>}/>
      <Route path='/player/:id' element = {<Player/>}/>
    </Routes>
  )
}

export default App