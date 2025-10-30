import { useEffect, useState } from 'react'
import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import NavBar from './components/NavBar'
import SignUp from './components/SignUp'
import Login from './components/Login'
import PlansPage from './components/PlansPage'
import Success from './components/Success'
import Cancel from './components/Cancel'
import HomePage from './components/HomePage'
import Question from './components/Question'

import { getAuth } from 'firebase/auth'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { db } from './config/firebase'
import LoadingComp from './components/LoadingComp'

import { PremiumContext } from './context/PremiumContext'
import { userContext } from './context/UserContext'



function App() {
  const currLocation = useLocation()
  const auth = getAuth()
  const [curruser, setCurruser] = useState(undefined)
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setloading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth , async(user)=>{
      setCurruser(user);
      if(user){
        const docRef = doc(db,"users",user.uid);
        const docSnap = await getDoc(docRef);
        if(docSnap.exists()){
          setIsPremium(docSnap.data().isPremium)
        } else{
          setIsPremium(false)
        }
      } else{
        setIsPremium(false)
        
      }
      setloading(false);
    })
    return () => unsubscribe(); 
  }, [auth])

  if (loading) {
    return <LoadingComp/>;
  }

  console.log('Current user:', curruser); 
  console.log('isPremium in app:', isPremium); 
  

  return (
    <>
    <userContext.Provider value={curruser}>
      <PremiumContext.Provider value={isPremium}>
        {currLocation.pathname === "/" && <NavBar currentUser={curruser} isPremium={isPremium}/>}
        
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/plans' element={<PlansPage/>}/>
          <Route path='/success' element={<Success/>} />
          <Route path='/cancel' element={<Cancel/>}/>
          <Route path='/postquestion' element={<Question isPremium={isPremium}/>}/>
        </Routes>
       </PremiumContext.Provider>
       </userContext.Provider>
    </>
  )
}

export default App
