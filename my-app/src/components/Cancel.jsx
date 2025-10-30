import React from 'react'
import { Link } from 'react-router-dom'

const Cancel = () => {
  return (
   <div className='cancel'>
         <div>
           <img src="http://cdn.printme.online/wp-content/uploads/2020/04/payment_fail_icon.png" alt="" />
         </div>
         <div className='paymendone'>
           <span>Failed</span>
           <Link className='link' to='/'>Go Back</Link>
         </div>
         
    </div>
  )
}

export default Cancel
