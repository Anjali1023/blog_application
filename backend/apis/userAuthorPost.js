const UserModel=require('../userModels/userAuthor')

async function createUserAuthorModel(req,res){
    const newUSer=req.body;
    const datainDb=await UserModel.findOne({email:newUSer.email})
    if(datainDb===null)
    {
        let newDoc=new UserModel(newUSer)
        let savedDoc=await newDoc.save()
        res.status(201).send({message:"new user",payload:savedDoc})
    }
    else
    {
        if(datainDb.role===newUSer.role)
        {
           res.status(200).send({message:"user exists",payload:datainDb})
        }
        else
        {
            res.status(200).send({message:"Invalid Role"})
        }
    }
}

module.exports=createUserAuthorModel;