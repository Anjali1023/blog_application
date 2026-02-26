const exp=require('express')
const app=exp()
const mongoose=require('mongoose')
const userapi=require('./apis/user')
const authorapi=require('./apis/author')
const adminapi=require('./apis/admin')
const cors=require('cors')
require('dotenv').config()
app.use(cors())

mongoose.connect(process.env.DBURL)
.then(()=>{
    app.listen(process.env.PORT,()=>{console.log("connected to http server")})
    console.log("connected to db")
})
.catch(err=>console.log(err))

app.get('/',(req,res)=>{
    res.send({message:"demo"});
})

app.use(exp.json())

app.use('/user-api',userapi)
app.use('/author-api',authorapi)
app.use('/admin-api',adminapi)