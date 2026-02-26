const exp=require('express')
const userApp=exp.Router()
const UserModel=require('../userModels/userAuthor');
const ArticleModel=require('../userModels/article')
const expressAsyncHandler=require('express-async-handler')
const createUserAuthorModel=require('./userAuthorPost')
const {requireAuth,clerkMiddleware}=require("@clerk/express")
require('dotenv').config()
userApp.use(exp.json())

userApp.post('/user',expressAsyncHandler(createUserAuthorModel))

//adding comments
userApp.put('/comment/:articleId',expressAsyncHandler(async(req,res)=>{
    const commentObject=req.body;
    const commentsArticle=await ArticleModel.findOneAndUpdate(
        {articleId:req.params.articleId},
        {$push:{comments:commentObject}},
        {returnOriginal:false}
    )
    res.status(200).send({message:"comments created",payload:commentsArticle})
}))

userApp.get('/users',requireAuth({signInUrl:"unauthorized"}),expressAsyncHandler(async(req,res)=>{
    const articles=await UserModel.find({role:'user'})
    res.send({message:"all users",payload:articles})
}))

//get user by id
userApp.get('/users/:_id',expressAsyncHandler(async(req,res)=>{
    const user=await UserModel.findById(req.params._id)
    res.send({message:"user found",payload:user})
}))

//edit user
userApp.put('/user/:email',expressAsyncHandler(async(req,res)=>{
    const delArticle=req.body
    const deleteSchema=await UserModel.findByIdAndUpdate(
        delArticle._id,
        {...delArticle},
        {returnOriginal:false}
    )
    res.status(200).send({message:"block user",payload:deleteSchema})
}))

userApp.get('/unauthorized',(req,res)=>{
    res.send({message:"Unauthorized request"})
})
module.exports=userApp;