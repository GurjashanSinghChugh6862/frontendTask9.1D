import React from 'react'
import PlanCard from './PlanCard'


const PlansPage = () => {

    const plans = [
        {
            name:"Premium",
            price:"25$",
            priceID : "price_1SGBptDr2CyjyfRrYHJmtK0W",
            features: [
                "Basic feature access",
                "Weekely Updates",
                "Upto 4 Hours Usage",
                "Simple UI"
            ]
        }
        
    ]


  return (
    <div className='plansBody'>
      <div className="head">

        <div className="title">
            Choose your right plan
        </div>

        <div className="desc">
            <p>Select from best plans, ensuring a perfect match. Need more or less</p>
            <p>Customize Your subscription for a semless fit!</p>
        </div>

        <div className="timeline">
            <button className='mnthbtn'>Monthly</button>
            <button className='anualbtn'>Quatrly</button>
        </div>

      </div>

        <div className="cards">
            <PlanCard/>
            <PlanCard plans={plans[0]}/>
        </div>

    </div>
  )
}

export default PlansPage
