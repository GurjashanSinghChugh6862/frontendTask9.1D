const express = require("express")
const stripe = require("stripe")("sk_test_51SEk8ZDr2CyjyfRr6tfagvhFUMNULbkUjMvdcl8HzS0xil2BEvSibosUT9fWdO8HkYkDRfiyKIDX61OvPtZVQYJv00VxXvtjv9") 
const cors = require("cors")


const app = express()

app.use(express.json())
app.use(cors({origin:'http://localhost:5173'}))


//routes
app.get("/",(req, res)=>{
    res.send("It works")
})

app.post("/payment", async(req,res)=>{

    try{
        const session = await stripe.checkout.sessions.create({
            line_items:[
                {
                    price:"price_1SGBptDr2CyjyfRrYHJmtK0W",
                    quantity:1,
                }
            ],
            mode:"subscription",
            success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url:  `${req.headers.origin}/cancel`
        })
        res.json({url:session.url})
    }catch(err){
        console.error("Create session error:", err);
        res.status(500).json({ error: err.message });
    }

})


//listen
app.listen(8282, ()=>{
    console.log("Listening at Port 8282")
})