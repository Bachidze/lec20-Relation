const { Router } = require("express");
const postsModel = require("../models/posts.model");
const usersModel = require("../models/users.model");

const postsRouter = Router()




postsRouter.get("/",async (req,res) => {
    const posts = await postsModel.find().populate("user","-password")
    res.json({message:"find all posts successfully",data:posts})
})

postsRouter.post("/",async (req,res) => {
    const {title,desc} = req.body
    if(!title || !desc){
        return res.status(400).json({message:"title and desc is required ",data:null})
    }

    const newPost = await postsModel.create({title,desc,user:req.userId})
    console.log(req.userId)
    await usersModel.findByIdAndUpdate(req.userId,{$push:{posts:newPost._id}})

    res.json({message:"created successfully",data:newPost})
})



module.exports = postsRouter
