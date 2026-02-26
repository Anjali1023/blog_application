const exp=require('express')
const adminApp=exp.Router()
const expressAsyncHandler=require('express-async-handler')
adminApp.use(exp.json())
const createUserAuthorModel=require('./userAuthorPost')
const UserModel=require('../userModels/userAuthor')
const ArticleModel=require('../userModels/article')
const {requireAuth,clerkMiddleware}=require("@clerk/express")
require('dotenv').config()
adminApp.use(exp.json());

adminApp.post('/admin',expressAsyncHandler(createUserAuthorModel))

// adminApp.get('/articles',requireAuth({signInUrl:"unauthorized"}),expressAsyncHandler(async(req,res)=>{
//   const articles=await ArticleModel.find({isArticleActive:true})
//   res.send({message:"all users",payload:articles})
// }))

adminApp.delete(
    "/admin/:_id",
    expressAsyncHandler(async (req, res) => {
      const _id = req.params._id;
      let deletedUser = await ArticleModel.findByIdAndDelete(_id);
      res.send({ message: "user removed", payload: deletedUser });
    })
  );


module.exports=adminApp