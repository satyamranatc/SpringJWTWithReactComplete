import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/test">Test</Link></li>
        {/* Use Ternary Operator */}
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/login">Login</Link></li> //Auth Api For Jwt Auth for sign in and register 
        
      </ul>
    </nav>
  )
}
