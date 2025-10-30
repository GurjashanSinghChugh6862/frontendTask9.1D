import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../config/firebase'
import "./Login.css"
import { useNavigate } from 'react-router-dom'
import { setDoc, doc } from 'firebase/firestore'
import { db } from '../config/firebase'


const SignUp = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [confirmPass, setConfirmPass] = useState("")
    const navigate = useNavigate()


    const handleSignUp = async()=>{
        if(!name || !email || !pass || !confirmPass){
            alert("Fill all the fields")
            return
        }
        if(pass != confirmPass){
            alert("Password do not match!")
            return
        }
        try{
            
            const userCredential = await createUserWithEmailAndPassword(auth, email,pass)
            const user = userCredential.user
            navigate('/login')
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                isPremium:false,
            });
        }catch(e){
            console.log(e)
        }

    }
    

    return (
        <>
        <div className="container">
            <div className='loginContainer'>
                <div className="left"></div>

                <div className="right">
                    
                    <div style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Create a DEV@Deakin Account</div>

                    <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
                        <input onChange={(e)=>setName(e.target.value)} type="text" placeholder='Name...'/>
                        <input onChange={(e)=>setEmail(e.target.value)} type="email" placeholder='Email...'/>
                        <input onChange={(e)=>setPass(e.target.value)} type="password" placeholder='Pass...'/>
                        <input onChange={(e)=>setConfirmPass(e.target.value)} type="password" placeholder='Confirm Pass...'/>
                    </div>

                    <button onClick={handleSignUp} style={{marginTop:'20px',marginBottom:'10px', width:'100%', borderRadius:"20px", padding:'10px 0px', cursor:'pointer', backgroundColor:'rgb(5,111,222)', color:'white'}}>Sign Up</button>
                </div>


            </div>
        </div>
        </>
    )
}

export default SignUp
