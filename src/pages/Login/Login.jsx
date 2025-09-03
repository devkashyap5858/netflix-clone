import React, { useState } from 'react'
import './Login.css'
import Logo from '../../assets/logo.png'
import { login,signup } from '../../firebase'

const Login = () => {

  const [singState,setSingState] = useState('Sign In');

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");


  const user_auth = async(e)=>{
    e.preventDefault();
    if(singState==='Sign In'){
      await login(email,password);
    }
    else {
      await signup(name,email,password)
    }
  }




  return (
    <div className='login'>
      <img src={Logo} alt="Netflix Logo" className='login_logo' />

      <div className="login_form">
        <h1>{singState}</h1>
        <form>
          {singState==="Sign Up"?
          <input value={name} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder='Your Name' />:<></>}
          <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder='Email' />
          <input value={password} onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder='Password' />
          <button onClick={user_auth} type="submit">{singState}</button>

          <div className="form_help">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>
            <p className="help_link">Need Help?</p>
          </div>
        </form>

        <div className="form_switch">

          {singState==="Sign In"? <p>New to Netflix? <span onClick={()=>{setSingState("Sign Up")}}>Sign up now</span></p>:<p>Already have an account? <span onClick={()=>{setSingState("Sign In")}}>Sign In</span></p>}
        </div>
      </div>
    </div>
  )
}

export default Login
