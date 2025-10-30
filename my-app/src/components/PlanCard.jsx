import React, {useMemo, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { PremiumContext } from '../context/PremiumContext'
import { userContext } from '../context/UserContext'



const PlanCard = ({plans}) => {

    const [loading, setLoading] = useState(false)
    const isPremium = useContext(PremiumContext)
    const currUser = useContext(userContext)
    const navigate = useNavigate()

    const handleCheckout = async()=>{
        if(isPremium){
            alert("You already bought this plan")
            return;
        }
        if(!currUser){
            alert("Please Login First")
            navigate("/login");
            return;
        }
        if(!plans){
            navigate('/')
            return;
        }

        const response = await fetch('http://localhost:8282/payment', {
            method:'POST',
            headers:{
                'Content-Type' : 'application/json',
            },
            body:JSON.stringify({})
        })
        const data = await response.json()
        if(data.url){
            window.location=data.url;
        }else{
            console.log("Not URL returned", data)
        }
    }
    

    
    return (
        <div className="planscard">
            <div className="name">
                {plans?"Premium":"Free"}
            </div>
            <div className="desc">
                Ideal for simple Use. Includes very common features like seeing other questions
            </div>
            <div className="prizing">
                <span className='amount'>{plans?"15$":"0$"}</span>
                <span className='time'>/month</span>
            </div>


            <div className="specifications">
                <ul className='listopt'>
                    <li>{plans?"Messages":"OPTION A"}</li>
                    <li>{plans?"Banners":"OPTION A"}</li>
                    <li>{plans?"Themes":"OPTION A"}</li>
                    <li>{plans?"Content Controls":"OPTION A"}</li>
                </ul>
            </div>
            <div className="checkout">
                <button onClick={handleCheckout}  className="checkoutbtn">Checkout</button>
            </div>
        </div>
    )
}

export default PlanCard
