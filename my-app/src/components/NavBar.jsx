import React, { useEffect, useState } from 'react'
import { Link} from 'react-router-dom'

const NavBar = ({isPremium}) => {
  useEffect(() => {
    if(isPremium){
      console.log("Yes")
    } else{
      console.log("NO")
    }
  
    
  }, [])
  const [isDark, setIsDark] = useState(false)
  const toggletheme = ()=>{
    if(!isPremium){
      alert("Buy Premium for this feature")
      return;
    }
    setIsDark(!isDark)
  }
  
  return (
    <div className={isDark? "darkmode":"whitemode"}>
      <nav >
        <div className="logo">Dev@Deakin</div>
        <input style={{width:'50%', height:'40px',borderRadius:'50px', paddingLeft:'20px'}} type="text" placeholder='Search...'/>
        <div style={{display:'flex', gap:'10px', alignItems:'center'}}>
          <Link to="/login" className="link">
            <div className="navcomp">Login</div>
          </Link>
          <Link to="/plans" className="link">
            <div className="navcomp">Plans</div>
          </Link>
          <Link to="/postquestion" className="link">
            <div className="navcomp">Post Question</div>
          </Link>
          <div className='toggle-container' onClick={toggletheme}>
            <div className={`toggle-circle ${isDark ? "dark" : ""}`}></div>
          </div>
        </div>
    </nav>
    </div>
  )
}

export default NavBar
