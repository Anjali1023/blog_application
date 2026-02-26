const exp=require('express')
const authorApp=exp.Router()
const expressAsyncHandler=require('express-async-handler')
authorApp.use(exp.json())
const createUserAuthorModel=require('./userAuthorPost')
const UserModel=require('../userModels/userAuthor')
const ArticleModel=require('../userModels/article')
const {requireAuth,clerkMiddleware}=require("@clerk/express")
require('dotenv').config()



authorApp.post('/author',expressAsyncHandler(createUserAuthorModel))

authorApp.post('/article',expressAsyncHandler(async (req,res)=>{
    const newArticle=req.body;
    const newSchema=new ArticleModel(newArticle);
    const doc=await newSchema.save();
    res.status(201).send({message:"article user created",payload:doc})
}))

//get author by id
authorApp.get('/author/:_id',expressAsyncHandler(async(req,res)=>{
    const user=await UserModel.findById(req.params._id)
    res.send({message:"user found",payload:user})
}))

//edit author
authorApp.put('/author/:_id',expressAsyncHandler(async(req,res)=>{
    const delArticle=req.body
    const deleteSchema=await UserModel.findByIdAndUpdate(
        delArticle._id,
        {...delArticle},
        {returnOriginal:false}
    )
    res.status(200).send({message:"block user",payload:deleteSchema})
}))


//delete article(soft delete)
authorApp.put('/articles/:articleId',expressAsyncHandler(async(req,res)=>{
    const delArticle=req.body
    const deleteSchema=await ArticleModel.findByIdAndUpdate(
        delArticle._id,
        {...delArticle},
        {returnOriginal:false}
    )
    res.status(200).send({message:"deleted user",payload:deleteSchema})
}))


//get articles

authorApp.get('/articles',requireAuth({signInUrl:"unauthorized"}),expressAsyncHandler(async(req,res)=>{
    const articles=await ArticleModel.find({isArticleActive:true})
    res.send({message:"all users",payload:articles})
}))

//get articles by category
authorApp.get('/articles/:category',expressAsyncHandler(async(req,res)=>{
    const category=req.params.category
    if(category==='AI')
    {
        const categoryArticles=await ArticleModel.find({category:'ai'})
        res.send({message:"category articles",payload:categoryArticles})
    }
    else if(category==='ML')
    {
        const categoryArticles=await ArticleModel.find({category:'ml'})
        res.send({message:"category articles",payload:categoryArticles})
    }
    else if(category==='Technology')
    {
        const categoryArticles=await ArticleModel.find({category:'tech'})
        res.send({message:"category articles",payload:categoryArticles})
    }
    else if(category==='BhagavadGita')
    {
        const categoryArticles=await ArticleModel.find({category:'bg'})
        res.send({message:"category articles",payload:categoryArticles})
    }
    else if(category==='Enviornment')
    {
        const categoryArticles=await ArticleModel.find({category:'gr'})
        res.send({message:"category articles",payload:categoryArticles})
    }
}))


//get all authors
authorApp.get('/authors',requireAuth({signInUrl:"unauthorized"}),expressAsyncHandler(async(req,res)=>{
    const articles=await UserModel.find({role:'author'})
    res.send({message:"all users",payload:articles})
}))

authorApp.get('/unauthorized',(req,res)=>{
    res.send({message:"Unauthorized request"})
})

module.exports=authorApp