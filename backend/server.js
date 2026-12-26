const express  = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// app.use(cors());
app.use(cors({
    origin: process.env.CLIENT_URL || "*"
}))
app.use(express.json());

const PORT = process.env.PORT || 5000;

const users = [
    {
        id: 1,
        name: "Ramya",
        email: "ramya@gmail.com",
        password: "1234"
    },
    {
        id: 2,
        name: "Priya",
        email: "priya@gmail.com",
        password: "5678"
    }
]

app.get('/',(req,res)=>{
    res.send("Backend server is working")
})

app.get('/api/users', (req,res)=>{
    res.json(users);
})

app.post('/api/login', (req,res)=>{
   const{email, password} = req.body;

   const user = users.find((user)=> 
    user.email === email && user.password === password)

   if(!user){
    return res.status(401).json({
        success: false,
        message: "Invalid Email or Password"
    })
   }
   res.status(200).json({
    success: true,
    message: "Login Successful",
    user: {
        id: user.id,
        name: user.name,
        email: user.email
    }
   })
})

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})