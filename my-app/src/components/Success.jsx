import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { userContext } from '../context/UserContext'
import { db } from '../config/firebase'
import { doc, updateDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

const Success = () => {

  const currUser = useContext(userContext)
  const navigate = useNavigate()
  console.log("AT success Page:",currUser)
  useEffect(() => {
    const markPremium = async () => {
      if (!currUser) return;

      try {
        const userRef = doc(db, "users", currUser.uid);
        await updateDoc(userRef, { isPremium: true });
        alert("Payment successful! Premium activated 🎉");
        navigate("/");
      } catch (err) {
        console.error("Error updating Firestore:", err);
      }
    }
    markPremium();
  }, [navigate])
  

  return (
    <div className='success'>
      <div className="img">
        <img src="https://png.pngtree.com/png-vector/20230910/ourmid/pngtree-3d-tick-sign-icon-png-image_9225323.png" alt="" />
      </div>
      <div className='paymendone'>
        <span>Successfull</span>
        <Link className='link' to='/'>Go Back</Link>
      </div>
      
    </div>
  )
}

export default Success
