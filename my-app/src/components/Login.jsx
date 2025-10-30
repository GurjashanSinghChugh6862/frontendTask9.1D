import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../config/firebase'
import Input_Comp from './Input_Comp'
import './Login.css'
import { Link, Navigate, useNavigate } from 'react-router-dom'


const Login = () => {

    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const navigate = useNavigate()

    const handleSignIn = async () => {
        try{

            const user = await signInWithEmailAndPassword(auth, email, pass)
            navigate('/')
        } catch(e){
            console.log(e)
            alert("Invalid Email or Password")
            navigate('/signup')
        }
    }

    return (
        <div className="container">
            <div className='loginContainer'>
                <div className="left">

                </div>

                <div className="right">
                    <div style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Hello Again</div>
                    <div style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Welcome Back</div>
                    <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
                         <input onChange={(e)=>setEmail(e.target.value)} type="email" placeholder="Email..." required/>
                
                         <input onChange={(e) => setPass(e.target.value)} type="password" placeholder="Pass.." required/>
                    </div>
                    <button onClick={handleSignIn} style={{marginTop:'20px',marginBottom:'10px', width:'100%', borderRadius:"20px", padding:'10px 0px', cursor:'pointer', backgroundColor:'rgb(5,111,222)', color:'white'}}>Login</button>
                    <div style={{textAlign:'center'}}>
                        Dont have an account? <Link to='/signup'>Sing Up</Link>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Login

