import React from 'react'
import { useState, useEffect } from 'react'
import { auth, db } from '../config/firebase'
import { getAuth } from 'firebase/auth'


const PremiumFeature = () => {
    const [isPremium, setIsPremium] = useState(false)
    const auth = getAuth()
    console.log(auth)
  return (
    <div>
      hello preium page
    </div>
  )
}

export default PremiumFeature
